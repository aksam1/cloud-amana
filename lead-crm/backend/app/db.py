"""Database connection (SQLite to start; set DATABASE_URL to switch to Postgres)."""
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from .config import env


class Base(DeclarativeBase):
    pass


_engine = None
_Session = None


def configure(url: str | None = None):
    """Create the engine and the tables. Called once at startup (and by tests)."""
    global _engine, _Session
    url = url or env().database_url
    kwargs = {}
    if url.startswith("sqlite"):
        kwargs["connect_args"] = {"check_same_thread": False}
        if ":memory:" in url:
            from sqlalchemy.pool import StaticPool

            kwargs["poolclass"] = StaticPool
        else:
            Path(url.split("///", 1)[1]).parent.mkdir(parents=True, exist_ok=True)
    _engine = create_engine(url, **kwargs)
    _Session = sessionmaker(bind=_engine, expire_on_commit=False)
    from . import models  # noqa: F401  (registers the tables)

    Base.metadata.create_all(_engine)
    _add_missing_columns(_engine)
    return _engine


def _add_missing_columns(engine) -> None:
    """A tiny upgrade step: when a new version adds a column, add it to an existing
    leads.db so your saved leads keep working. (It never removes or changes anything.)"""
    from sqlalchemy import inspect, text

    inspector = inspect(engine)
    with engine.begin() as connection:
        for table in Base.metadata.sorted_tables:
            if not inspector.has_table(table.name):
                continue
            have = {c["name"] for c in inspector.get_columns(table.name)}
            for column in table.columns:
                if column.name in have:
                    continue
                kind = column.type.compile(engine.dialect)
                default = column.default.arg if column.default is not None and column.default.is_scalar else None
                if isinstance(default, bool):
                    extra = f" DEFAULT {'TRUE' if default else 'FALSE'}" if engine.dialect.name != "sqlite" else f" DEFAULT {int(default)}"
                elif isinstance(default, (int, float)):
                    extra = f" DEFAULT {default}"
                elif isinstance(default, str):
                    extra = " DEFAULT '" + default.replace("'", "''") + "'"
                else:
                    extra = ""
                connection.execute(text(f'ALTER TABLE {table.name} ADD COLUMN "{column.name}" {kind}{extra}'))


def session():
    if _Session is None:
        configure()
    return _Session()


def get_db():
    """FastAPI dependency: one database session per request."""
    db = session()
    try:
        yield db
    finally:
        db.close()
