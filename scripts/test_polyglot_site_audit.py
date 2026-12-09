import sqlite3
import unittest
from pathlib import Path

from polyglot_site_audit import LOCALES, MetadataParser, canonical_for_route, create_database


class MetadataParserTests(unittest.TestCase):
    def test_extracts_document_metadata(self):
        parser = MetadataParser()
        parser.feed(
            '<html lang="fa"><head><title>بانکداری</title>'
            '<link rel="canonical" href="https://saeedvarvaee.github.io/awesome-banking/fa/">'
            '</head><body><h1>صفحه</h1></body></html>'
        )
        self.assertEqual(parser.html_lang, "fa")
        self.assertEqual(parser.title, "بانکداری")
        self.assertEqual(parser.canonical_count, 1)
        self.assertEqual(parser.h1_count, 1)

    def test_canonical_route_maps_index_files_to_directory_urls(self):
        self.assertEqual(
            canonical_for_route("en", "knowledge/books/index.html"),
            "https://saeedvarvaee.github.io/awesome-banking/en/knowledge/books/",
        )
        self.assertEqual(
            canonical_for_route("fa", "index.html"),
            "https://saeedvarvaee.github.io/awesome-banking/fa/",
        )


class SQLiteSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = create_database()

    def tearDown(self):
        self.db.close()

    def insert_page(self, locale, route, canonical, title="Example", h1_count=1):
        self.db.execute(
            "INSERT INTO rendered_pages(locale, route, canonical_url, title, h1_count) "
            "VALUES (?, ?, ?, ?, ?)",
            (locale, route, canonical, title, h1_count),
        )

    def test_registry_contains_exactly_seven_locales(self):
        rows = self.db.execute("SELECT locale FROM locales ORDER BY locale").fetchall()
        self.assertEqual({row[0] for row in rows}, set(LOCALES))

    def test_duplicate_route_in_same_locale_is_rejected(self):
        self.insert_page("en", "index.html", "https://example.test/en/")
        with self.assertRaises(sqlite3.IntegrityError):
            self.insert_page("en", "index.html", "https://example.test/en/duplicate/")

    def test_duplicate_canonical_url_is_rejected(self):
        self.insert_page("en", "index.html", "https://example.test/shared/")
        with self.assertRaises(sqlite3.IntegrityError):
            self.insert_page("fa", "index.html", "https://example.test/shared/")

    def test_unknown_locale_and_invalid_metrics_are_rejected(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.insert_page("de", "index.html", "https://example.test/de/")
        with self.assertRaises(sqlite3.IntegrityError):
            self.insert_page("en", "bad.html", "https://example.test/en/bad/", title=" ")
        with self.assertRaises(sqlite3.IntegrityError):
            self.insert_page("en", "bad.html", "https://example.test/en/bad/", h1_count=0)

    def test_route_coverage_counts_distinct_locales(self):
        for locale in LOCALES:
            self.insert_page(locale, "index.html", f"https://example.test/{locale}/")
        self.assertEqual(
            self.db.execute("SELECT locale_count FROM route_locale_coverage WHERE route = 'index.html'").fetchone()[0],
            7,
        )


if __name__ == "__main__":
    unittest.main()
