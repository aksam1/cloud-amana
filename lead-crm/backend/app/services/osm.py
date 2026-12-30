"""Phase 2 (free option): find businesses in OpenStreetMap through the Overpass API.

No key and no account are needed. OpenStreetMap is a free map made by volunteers,
and its data may be stored and reused as long as it is credited
("© OpenStreetMap contributors"). It has fewer small businesses than Google Maps,
and fewer phone numbers, but it sometimes lists an email address.

Please be polite to the free servers: the app runs one search per category and
borough, and the daily run keeps that small.
"""
import json
import re

import httpx

from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import http
from ..models import Lead

OVERPASS_URL = "https://overpass-api.de/api/interpreter"

# Each NYC borough by its Wikidata id, so "Brooklyn" can't match Brooklyn, Ohio.
BOROUGHS = {
    "brooklyn": "Q18419",
    "queens": "Q18424",
    "manhattan": "Q11299",
    "bronx": "Q18426",
    "the bronx": "Q18426",
    "staten island": "Q18432",
}

# Words in a category -> the OpenStreetMap tags for that kind of business.
# The first matching row wins, so more specific words come first.
CATEGORY_TAGS = [
    (("nail",), ['["shop"="beauty"]["beauty"~"nail",i]', '["shop"="nail_salon"]']),
    (("barber",), ['["shop"="hairdresser"]["hairdresser"~"barber",i]', '["shop"="hairdresser"]["name"~"barber",i]', '["shop"="barber"]']),
    (("hair",), ['["shop"="hairdresser"]']),
    (("pizza",), ['["amenity"~"^(restaurant|fast_food)$"]["cuisine"~"pizza",i]']),
    (("cafe", "coffee"), ['["amenity"="cafe"]']),
    (("bakery", "bagel"), ['["shop"="bakery"]']),
    (("deli",), ['["shop"="deli"]']),
    (("bar", "pub"), ['["amenity"~"^(bar|pub)$"]']),
    (("restaurant", "food", "diner", "grill"), ['["amenity"~"^(restaurant|fast_food)$"]']),
    (("spa", "beauty", "lash", "brow", "wax"), ['["shop"="beauty"]', '["leisure"="spa"]']),
    (("tattoo",), ['["shop"="tattoo"]']),
    (("massage",), ['["shop"="massage"]']),
    (("florist", "flower"), ['["shop"="florist"]']),
    (("dry clean",), ['["shop"="dry_cleaning"]']),
    (("laundr",), ['["shop"="laundry"]']),
    (("auto", "mechanic", "car repair"), ['["shop"="car_repair"]']),
    (("car wash",), ['["amenity"="car_wash"]']),
    (("plumb",), ['["craft"="plumber"]']),
    (("electric",), ['["craft"="electrician"]']),
    (("locksmith",), ['["shop"="locksmith"]', '["craft"="locksmith"]']),
    (("tailor",), ['["craft"="tailor"]', '["shop"="tailor"]']),
    (("dentist", "dental"), ['["amenity"="dentist"]']),
    (("gym", "fitness"), ['["leisure"="fitness_centre"]']),
    (("grocery", "market", "convenience"), ['["shop"~"^(convenience|supermarket|greengrocer)$"]']),
    (("butcher", "halal meat"), ['["shop"="butcher"]']),
    (("pharmacy",), ['["amenity"="pharmacy"]']),
    (("hardware",), ['["shop"="hardware"]']),
    (("jewel",), ['["shop"="jewelry"]']),
    (("clothing", "clothes", "boutique"), ['["shop"~"^(clothes|boutique)$"]']),
    (("phone", "cell"), ['["shop"="mobile_phone"]']),
    (("pet",), ['["shop"="pet"]']),
    (("lawyer", "attorney"), ['["office"="lawyer"]']),
    (("accountant", "tax"), ['["office"~"^(accountant|tax_advisor)$"]']),
    (("real estate",), ['["office"="estate_agent"]']),
]


class OsmError(Exception):
    pass


def tag_filters(category: str) -> list[str]:
    words = (category or "").lower()
    for keys, filters in CATEGORY_TAGS:
        if any(key in words for key in keys):
            return filters
    # Unknown kind of business: look for its name among shops, offices and trades.
    safe = re.sub(r"[^a-z0-9 ]", "", words).strip()
    if not safe:
        return []
    return [f'["{kind}"]["name"~"{safe}",i]' for kind in ("shop", "amenity", "craft", "office")]


def area_filter(borough: str) -> str:
    qid = BOROUGHS.get((borough or "").strip().lower())
    if qid:
        return f'area["wikidata"="{qid}"]->.a;'
    safe = re.sub(r'["\\]', "", borough or "").strip()
    return f'area["name"="{safe}"]["boundary"="administrative"]->.a;'


def build_query(category: str, borough: str) -> str:
    filters = tag_filters(category)
    if not filters:
        raise OsmError(f"Don't know how to search OpenStreetMap for '{category}'.")
    lines = "".join(f"nwr{f}(area.a);" for f in filters)
    return f"[out:json][timeout:90];{area_filter(borough)}({lines});out center tags;"


def search(category: str, borough: str) -> list[dict]:
    """Run one search and return the raw OpenStreetMap elements."""
    query = build_query(category, borough)
    try:
        with http.client(timeout=120) as client:
            response = client.post(OVERPASS_URL, data={"data": query})
    except httpx.HTTPError as error:
        raise OsmError(f"Could not reach OpenStreetMap ({error.__class__.__name__}). Check your internet connection.")
    if response.status_code == 429:
        raise OsmError("The free OpenStreetMap server is busy. Try again in a few minutes.")
    if response.status_code != 200:
        raise OsmError(f"OpenStreetMap said {response.status_code}: {response.text[:200]}")
    return response.json().get("elements") or []


def _first(tags: dict, *names: str) -> str:
    for name in names:
        value = (tags.get(name) or "").strip()
        if value:
            return value.split(";")[0].strip()
    return ""


def _address(tags: dict) -> str:
    street = " ".join(p for p in (tags.get("addr:housenumber", ""), tags.get("addr:street", "")) if p).strip()
    city = tags.get("addr:city", "") or ""
    tail = " ".join(p for p in (tags.get("addr:state", "NY") if city else "", tags.get("addr:postcode", "")) if p)
    return ", ".join(p for p in (street, city, tail) if p)


def _hours(tags: dict) -> list[str]:
    """'Mo-Fr 09:00-18:00; Sa 10:00-16:00' -> ['Mo-Fr: 09:00-18:00', 'Sa: 10:00-16:00']"""
    raw = (tags.get("opening_hours") or "").strip()
    lines = []
    for part in [p.strip() for p in raw.split(";") if p.strip()][:7]:
        match = re.match(r"^([A-Za-z ,\-]+?)\s+(\d.*|off|closed)$", part)
        lines.append(f"{match.group(1)}: {match.group(2)}" if match else part)
    return lines


def to_lead_fields(element: dict) -> dict | None:
    tags = element.get("tags") or {}
    name = (tags.get("name") or "").strip()
    if not name or element.get("type") not in ("node", "way", "relation") or not element.get("id"):
        return None
    if tags.get("disused:shop") or tags.get("disused:amenity") or tags.get("opening_hours") == "closed":
        return None
    kind, osm_id = element["type"], element["id"]
    email = _first(tags, "email", "contact:email").lower()
    return {
        "google_place_id": f"osm:{kind}/{osm_id}",
        "name": name,
        "address": _address(tags),
        "phone": _first(tags, "phone", "contact:phone"),
        "website": _first(tags, "website", "contact:website", "url"),
        "email": email if "@" in email and " " not in email else "",
        "maps_url": f"https://www.openstreetmap.org/{kind}/{osm_id}",
        "hours_json": json.dumps(_hours(tags)),
    }


def save_elements(db: Session, elements: list[dict], category: str, borough: str, limit: int) -> dict:
    """Add businesses we don't have yet, up to `limit`; refresh phone and website on ones we have."""
    added = updated = 0
    for element in elements:
        fields = to_lead_fields(element)
        if fields is None:
            continue
        lead = db.scalar(select(Lead).where(Lead.google_place_id == fields["google_place_id"]))
        if lead is None:
            if added >= limit:
                continue
            email = fields.pop("email")
            db.add(
                Lead(
                    **fields,
                    category=category,
                    borough=borough,
                    email=email,
                    email_source="openstreetmap" if email else "",
                )
            )
            db.flush()
            added += 1
            continue
        changed = False
        for field in ("phone", "website"):
            if fields[field] and getattr(lead, field) != fields[field]:
                setattr(lead, field, fields[field])
                changed = True
        updated += changed
    db.commit()
    return {"added": added, "updated": updated, "skipped_closed": 0}
