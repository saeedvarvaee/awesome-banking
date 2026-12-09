-- SQLite schema for generated-site integrity checks.
PRAGMA foreign_keys = ON;

CREATE TABLE locales (
    locale TEXT PRIMARY KEY NOT NULL
        CHECK (locale IN ('en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'))
);

INSERT INTO locales(locale) VALUES
    ('en'), ('fa'), ('ar'), ('zh-cn'), ('es'), ('hi'), ('fr');

CREATE TABLE rendered_pages (
    id INTEGER PRIMARY KEY,
    locale TEXT NOT NULL REFERENCES locales(locale),
    route TEXT NOT NULL UNIQUE,
    canonical_url TEXT UNIQUE,
    title TEXT NOT NULL CHECK (length(trim(title)) > 0),
    h1_count INTEGER NOT NULL CHECK (h1_count >= 1)
);

CREATE INDEX rendered_pages_locale_idx ON rendered_pages(locale);

CREATE VIEW locale_coverage AS
SELECT locales.locale, COUNT(rendered_pages.id) AS page_count
FROM locales
LEFT JOIN rendered_pages ON rendered_pages.locale = locales.locale
GROUP BY locales.locale;
