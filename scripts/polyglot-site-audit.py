#!/usr/bin/env python3
"""Audit the rendered multilingual Astro site using Python's HTML parser and SQLite."""

from __future__ import annotations

import json
import re
import sqlite3
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / "dist"
REPORT = ROOT / "reports" / "polyglot-site-audit.json"
ORIGIN = "https://saeedvarvaee.github.io"
BASE_PATH = "/awesome-banking"
LOCALES = {
    "en": "en",
    "fa": "fa",
    "ar": "ar",
    "zh-cn": "zh-CN",
    "es": "es",
    "hi": "hi",
    "fr": "fr",
}


class MetadataParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title_parts: list[str] = []
        self.in_title = False
        self.html_lang = ""
        self.canonical = ""
        self.h1_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "html":
            self.html_lang = values.get("lang", "") or ""
        elif tag == "title":
            self.in_title = True
        elif tag == "link" and values.get("rel", "").lower() == "canonical":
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


def fail(message: str) -> None:
    print(f"FAIL {message}", file=sys.stderr)


def main() -> int:
    if not DIST.is_dir():
        fail("dist/ does not exist. Run the Astro production build first.")
        return 1

    schema = (ROOT / "scripts" / "polyglot-site-audit.sql").read_text(encoding="utf-8")
    db = sqlite3.connect(":memory:")
    db.executescript(schema)

    failures: list[str] = []
    counts: Counter[str] = Counter()
    pages: list[dict[str, str | int]] = []

    for locale, expected_lang in LOCALES.items():
        locale_root = DIST / locale
        if not locale_root.is_dir():
            failures.append(f"Missing generated locale directory: {locale}")
            continue

        for html_file in sorted(locale_root.rglob("*.html")):
            if html_file.name == "404.html":
                continue
            relative = html_file.relative_to(DIST).as_posix()
            parser = MetadataParser()
            try:
                parser.feed(html_file.read_text(encoding="utf-8"))
                parser.close()
            except (OSError, UnicodeError, ValueError) as exc:
                failures.append(f"Cannot parse {relative}: {exc}")
                continue

            title = parser.title
            canonical = parser.canonical.strip()
            if not title:
                failures.append(f"Missing document title: {relative}")
            if parser.html_lang != expected_lang:
                failures.append(
                    f"Wrong html lang for {relative}: expected {expected_lang}, got {parser.html_lang!r}"
                )
            if not canonical:
                failures.append(f"Missing canonical URL: {relative}")
            else:
                parsed = urlparse(canonical)
                if parsed.scheme != "https" or parsed.netloc != "saeedvarvaee.github.io":
                    failures.append(f"Canonical URL has an unexpected origin: {relative}: {canonical}")
                if not parsed.path.startswith(BASE_PATH + "/"):
                    failures.append(f"Canonical URL is outside the GitHub Pages base path: {relative}: {canonical}")
                if parsed.query or parsed.fragment:
                    failures.append(f"Canonical URL must not contain query or fragment: {relative}: {canonical}")

            if parser.h1_count < 1:
                failures.append(f"Missing primary h1 heading: {relative}")

            try:
                db.execute(
                    "INSERT INTO rendered_pages(locale, route, canonical_url, title, h1_count) VALUES (?, ?, ?, ?, ?)",
                    (locale, relative, canonical or None, title, parser.h1_count),
                )
            except sqlite3.IntegrityError as exc:
                failures.append(f"SQLite integrity violation for {relative}: {exc}")

            counts[locale] += 1
            pages.append({
                "locale": locale,
                "route": relative,
                "canonical": canonical,
                "title": title,
                "h1_count": parser.h1_count,
            })

    missing = db.execute("SELECT locale FROM locale_coverage WHERE page_count = 0 ORDER BY locale").fetchall()
    for (locale,) in missing:
        failures.append(f"No generated pages found for locale: {locale}")

    duplicate_routes = db.execute(
        "SELECT canonical_url, COUNT(*) FROM rendered_pages "
        "WHERE canonical_url IS NOT NULL GROUP BY canonical_url HAVING COUNT(*) > 1"
    ).fetchall()
    for canonical, count in duplicate_routes:
        failures.append(f"Canonical URL appears {count} times: {canonical}")

    report = {
        "schema_version": 1,
        "audit": "polyglot-static-site-quality",
        "status": "passed" if not failures else "failed",
        "site_origin": ORIGIN,
        "base_path": BASE_PATH,
        "locale_count": len(LOCALES),
        "page_count": len(pages),
        "locale_page_counts": dict(sorted(counts.items())),
        "checks": [
            "rendered HTML parses successfully",
            "localized html lang matches the locale registry",
            "document titles are non-empty",
            "canonical URLs use the expected HTTPS origin and GitHub Pages base path",
            "canonical URLs are unique",
            "each page has a primary h1 heading",
            "all seven locales contain generated pages",
            "SQLite uniqueness and integrity constraints",
        ],
        "failures": failures,
        "pages": pages,
    }
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"Audited {len(pages)} rendered pages across {len(LOCALES)} locales.")
    for locale, count in sorted(counts.items()):
        print(f"  {locale}: {count} pages")
    if failures:
        for failure in failures:
            fail(failure)
        print(f"Audit failed. Evidence: {REPORT.relative_to(ROOT)}")
        return 1

    print(f"Polyglot site audit passed. Evidence: {REPORT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
