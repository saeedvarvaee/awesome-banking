#!/usr/bin/env python3
"""Audit the built multilingual Astro site and emit deterministic quality evidence."""

from __future__ import annotations

import json
import sqlite3
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
REPORT = ROOT / "reports" / "polyglot-site-audit.json"
ORIGIN = "https://saeedvarvaee.github.io"
BASE_PATH = "/awesome-banking"
LOCALES = {
    "en": "en", "fa": "fa", "ar": "ar", "zh-cn": "zh-CN",
    "es": "es", "hi": "hi", "fr": "fr",
}


class MetadataParser(HTMLParser):
    """Extract the small set of document-level fields required by the audit."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title_parts: list[str] = []
        self.in_title = False
        self.html_lang = ""
        self.canonical = ""
        self.canonical_count = 0
        self.h1_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "html":
            self.html_lang = values.get("lang", "") or ""
        elif tag == "title":
            self.in_title = True
        elif tag == "link" and "canonical" in (values.get("rel", "") or "").lower().split():
            self.canonical_count += 1
            self.canonical = values.get("href", "") or ""
        elif tag == "h1":
            self.h1_count += 1

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)

    @property
    def title(self) -> str:
        return " ".join(" ".join(self.title_parts).split())


def canonical_for_route(locale: str, route: str) -> str:
    """Return the canonical URL expected for a generated locale-relative HTML file."""
    suffix = route[:-len("index.html")] if route.endswith("index.html") else route
    return f"{ORIGIN}{BASE_PATH}/{locale}/{suffix}"


def create_database(schema_path: Path | None = None) -> sqlite3.Connection:
    schema = (schema_path or ROOT / "scripts" / "polyglot-site-audit.sql").read_text(encoding="utf-8")
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA foreign_keys = ON")
    db.executescript(schema)
    return db


def audit_site(dist: Path = DIST) -> tuple[dict[str, object], list[str]]:
    db = create_database()
    failures: list[str] = []
    counts: Counter[str] = Counter()
    pages: list[dict[str, str | int]] = []

    for locale, expected_lang in LOCALES.items():
        locale_root = dist / locale
        if not locale_root.is_dir():
            failures.append(f"Missing generated locale directory: {locale}")
            continue

        for html_file in sorted(locale_root.rglob("*.html")):
            if html_file.name == "404.html":
                continue
            route = html_file.relative_to(locale_root).as_posix()
            relative = html_file.relative_to(dist).as_posix()
            parser = MetadataParser()
            try:
                parser.feed(html_file.read_text(encoding="utf-8"))
                parser.close()
            except (OSError, UnicodeError, ValueError) as exc:
                failures.append(f"Cannot parse {relative}: {exc}")
                continue

            title = parser.title
            canonical = parser.canonical.strip()
            valid = True
            if parser.html_lang != expected_lang:
                failures.append(f"Wrong html lang for {relative}: expected {expected_lang}, got {parser.html_lang!r}")
                valid = False
            if not title:
                failures.append(f"Missing document title: {relative}")
                valid = False
            if parser.canonical_count != 1 or not canonical:
                failures.append(f"Expected exactly one non-empty canonical link for {relative}, found {parser.canonical_count}")
                valid = False
            else:
                parsed = urlparse(canonical)
                expected = canonical_for_route(locale, route)
                if parsed.scheme != "https" or parsed.netloc != "saeedvarvaee.github.io":
                    failures.append(f"Unexpected canonical origin for {relative}: {canonical}")
                    valid = False
                if parsed.query or parsed.fragment:
                    failures.append(f"Canonical URL contains query or fragment for {relative}: {canonical}")
                    valid = False
                if canonical != expected:
                    failures.append(f"Canonical URL mismatch for {relative}: expected {expected}, got {canonical}")
                    valid = False
            if parser.h1_count < 1:
                failures.append(f"Missing primary h1 heading: {relative}")
                valid = False

            if valid:
                try:
                    db.execute(
                        "INSERT INTO rendered_pages(locale, route, canonical_url, title, h1_count) VALUES (?, ?, ?, ?, ?)",
                        (locale, route, canonical, title, parser.h1_count),
                    )
                except sqlite3.IntegrityError as exc:
                    failures.append(f"SQLite integrity violation for {relative}: {exc}")
                    valid = False

            counts[locale] += 1
            pages.append({
                "locale": locale,
                "route": route,
                "canonical": canonical,
                "title": title,
                "h1_count": parser.h1_count,
                "valid": int(valid),
            })

    for locale, in db.execute("SELECT locale FROM locale_coverage WHERE page_count = 0 ORDER BY locale"):
        failures.append(f"No valid generated pages found for locale: {locale}")

    incomplete_routes = db.execute(
        "SELECT route, COUNT(DISTINCT locale) AS locale_count "
        "FROM rendered_pages GROUP BY route HAVING locale_count != ? ORDER BY route",
        (len(LOCALES),),
    ).fetchall()
    for route, locale_count in incomplete_routes:
        failures.append(f"Route is present in {locale_count}/{len(LOCALES)} locales: {route}")

    route_count = db.execute("SELECT COUNT(DISTINCT route) FROM rendered_pages").fetchone()[0]
    canonical_count = db.execute("SELECT COUNT(DISTINCT canonical_url) FROM rendered_pages").fetchone()[0]
    valid_page_count = db.execute("SELECT COUNT(*) FROM rendered_pages").fetchone()[0]
    page_count = len(pages)
    report: dict[str, object] = {
        "schema_version": 1,
        "audit": "polyglot-static-site-quality",
        "status": "passed" if not failures else "failed",
        "site_origin": ORIGIN,
        "base_path": BASE_PATH,
        "locale_count": len(LOCALES),
        "page_count": page_count,
        "valid_page_count": valid_page_count,
        "route_count": route_count,
        "canonical_url_count": canonical_count,
        "route_locale_coverage": (
            round((valid_page_count / (route_count * len(LOCALES))), 6) if route_count else 0
        ),
        "locale_page_counts": dict(sorted(counts.items())),
        "checks": [
            "rendered HTML parses successfully",
            "html lang matches the seven-locale registry",
            "each page has a non-empty title and exactly one canonical URL",
            "canonical URLs match their locale-relative generated routes",
            "each page has a primary h1 heading",
            "SQLite enforces locale, route, title, heading and canonical uniqueness constraints",
            "every generated route is present in all seven locales",
        ],
        "failures": failures,
        "pages": pages,
    }
    db.close()
    return report, failures


def main() -> int:
    if not DIST.is_dir():
        print("FAIL dist/ does not exist. Run the Astro production build first.", file=sys.stderr)
        return 1

    report, failures = audit_site()
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(
        f"Audited {report['page_count']} HTML pages, "
        f"{report['route_count']} routes and {report['locale_count']} locales."
    )
    for locale, count in sorted(report["locale_page_counts"].items()):
        print(f"  {locale}: {count} pages")
    if failures:
        for failure in failures:
            print(f"FAIL {failure}", file=sys.stderr)
        print(f"Audit failed. Evidence: {REPORT.relative_to(ROOT)}")
        return 1

    print(f"Polyglot site audit passed. Evidence: {REPORT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
