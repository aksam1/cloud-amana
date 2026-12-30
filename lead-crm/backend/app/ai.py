"""The one place that talks to an AI model.

Both uses (scoring a website, sorting a reply) ask for a small JSON answer.
Order: Claude if ANTHROPIC_API_KEY is set (paid), otherwise Google Gemini if
GEMINI_API_KEY is set (has a free tier). If neither is set, or the call fails,
this returns None and the caller falls back to a simple built-in rule, so the
app still works for free.
"""
import json
import logging

from . import http
from .config import env

log = logging.getLogger("leadcrm.ai")


def ask_json(system: str, user: str, schema: dict) -> dict | None:
    if env().anthropic_api_key:
        return _ask_claude(system, user, schema)
    if env().gemini_api_key:
        return _ask_gemini(system, user, schema)
    return None


def _ask_claude(system: str, user: str, schema: dict) -> dict | None:
    key = env().anthropic_api_key
    import anthropic

    client = anthropic.Anthropic(api_key=key, timeout=90.0, max_retries=2)
    try:
        response = client.messages.create(
            model=env().claude_model,
            max_tokens=16000,
            system=system,
            messages=[{"role": "user", "content": user}],
            # Low effort keeps these small jobs quick and cheap; the schema
            # guarantees the answer is valid JSON in the shape we asked for.
            output_config={"effort": "low", "format": {"type": "json_schema", "schema": schema}},
        )
    except anthropic.AuthenticationError:
        log.error("Claude rejected the API key. Check ANTHROPIC_API_KEY in .env")
        return None
    except anthropic.RateLimitError:
        log.warning("Claude rate limit reached; using the built-in rule for this one")
        return None
    except anthropic.APIStatusError as error:
        log.error("Claude API error %s: %s", error.status_code, error.message)
        return None
    except anthropic.APIConnectionError:
        log.error("Could not reach the Claude API")
        return None

    if response.stop_reason != "end_turn":
        log.warning("Claude stopped early (%s); using the built-in rule", response.stop_reason)
        return None
    text = next((block.text for block in response.content if block.type == "text"), "")
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        log.warning("Claude returned something that was not JSON")
        return None


GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def _gemini_schema(schema: dict) -> dict:
    """Gemini accepts a smaller set of schema words, so drop the ones it rejects."""
    out = {}
    for key, value in schema.items():
        if key == "additionalProperties":
            continue
        if key == "properties":
            out[key] = {name: _gemini_schema(sub) for name, sub in value.items()}
        elif key == "enum" and schema.get("type") != "string":
            continue  # Gemini only takes text enums; the answer is checked below instead
        else:
            out[key] = value
    return out


def _matches(answer, schema: dict) -> bool:
    """A small check that the answer has the fields and values we asked for."""
    if not isinstance(answer, dict):
        return False
    for name in schema.get("required", []):
        if name not in answer:
            return False
    for name, rule in schema.get("properties", {}).items():
        if name not in answer:
            continue
        value = answer[name]
        kind = rule.get("type")
        if kind == "integer" and (isinstance(value, bool) or not isinstance(value, int)):
            return False
        if kind == "string" and not isinstance(value, str):
            return False
        if "enum" in rule and value not in rule["enum"]:
            return False
    return True


def _ask_gemini(system: str, user: str, schema: dict) -> dict | None:
    body = {
        "systemInstruction": {"parts": [{"text": system}]},
        "contents": [{"role": "user", "parts": [{"text": user}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "responseSchema": _gemini_schema(schema),
            "temperature": 0.2,
        },
    }
    try:
        with http.client(timeout=60) as client:
            response = client.post(
                GEMINI_URL.format(model=env().gemini_model),
                json=body,
                headers={"x-goog-api-key": env().gemini_api_key},
            )
    except Exception:
        log.error("Could not reach the Gemini API")
        return None
    if response.status_code != 200:
        log.error("Gemini API error %s: %s", response.status_code, response.text[:200])
        return None
    try:
        parts = response.json()["candidates"][0]["content"]["parts"]
        answer = json.loads("".join(part.get("text", "") for part in parts))
    except (KeyError, IndexError, TypeError, ValueError):
        log.warning("Gemini returned something that was not the JSON we asked for")
        return None
    return answer if _matches(answer, schema) else None


def provider() -> str:
    """Which AI is used: "claude", "gemini" or "" (none, so the built-in rules are used)."""
    if env().anthropic_api_key:
        return "claude"
    if env().gemini_api_key:
        return "gemini"
    return ""


def is_configured() -> bool:
    return bool(provider())
