#!/usr/bin/env python3
"""Verify the real cover assets in bookshelf section 01 and emit a build-time manifest.

The script never downloads copyrighted cover art into the repository. It validates
remote image responses, discovers a Google Books replacement when the canonical
URL is unavailable, and writes only URL metadata plus an audit/contact sheet.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import datetime as dt
import difflib
import io
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/content/bookshelf.md"
MANIFEST = ROOT / "public/data/banking-fundamentals-covers.json"
REPORT = ROOT / "reports/banking-fundamentals-cover-audit.json"
CONTACT = ROOT / "reports/banking-fundamentals-cover-contact-sheet.jpg"
USER_AGENT = "AwesomeBanking-CoverAudit/1.0 (+https://github.com/saeedvarvaee/awesome-banking)"
TIMEOUT = 18
MAX_BYTES = 8 * 1024 * 1024


def section_rows(text: str) -> list[str]:
    start = text.find("## 01. Banking fundamentals and bank management")
    end = text.find("\n## 02.", start + 1)
    if start < 0:
        raise RuntimeError("Section 01 heading was not found.")
    section = text[start:end if end >= 0 else None]
    return [line for line in section.splitlines() if line.startswith("| <img src=")]


def parse_row(line: str, index: int) -> dict:
    cells = [part.strip() for part in line.split("|")[1:-1]]
    if len(cells) != 3:
        raise ValueError(f"Section 01 row {index} does not have exactly three cells.")
    image = re.search(r'<img\s+src="([^"]+)"[^>]*alt="([^"]*)"', cells[0], re.I)
    title = re.search(r"\*\*\[([^\]]+)\]\(([^)]+)\)\*\*", cells[1])
    author = re.search(r"<br\s*/?>([^|]+)", cells[1], re.I)
    if not image or not title or not author:
        raise ValueError(f"Section 01 row {index} is missing image, title, or author metadata.")
    isbn_match = re.search(r"/isbn/(97[89]\d{10})", image.group(1))
    if not isbn_match:
        isbn_match = re.search(r"\b(97[89]\d{10})\b", line)
    return {
        "index": index,
        "title": title.group(1).strip(),
        "author": author.group(1).strip(),
        "source_url": image.group(1).replace("&amp;", "&"),
        "alt": image.group(2).strip(),
        "href": title.group(2),
        "isbn13": isbn_match.group(1) if isbn_match else None,
    }


def fetch_bytes(url: str, accept: str = "image/avif,image/webp,image/png,image/jpeg,image/*,*/*;q=0.8") -> tuple[bytes, str]:
    last_error = None
    for attempt in range(4):
        request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
        try:
            with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
                content_type = response.headers.get("Content-Type", "").split(";")[0].lower()
                payload = response.read(MAX_BYTES + 1)
                if len(payload) > MAX_BYTES:
                    raise ValueError("response exceeded 8 MiB safety limit")
                if response.status != 200:
                    raise ValueError(f"HTTP {response.status}")
                return payload, content_type
        except urllib.error.HTTPError as error:
            last_error = error
            if error.code not in (429, 500, 502, 503, 504) or attempt == 3:
                raise
            retry_after = error.headers.get("Retry-After")
            delay = min(float(retry_after), 12.0) if retry_after and retry_after.isdigit() else 1.5 * (2 ** attempt)
            time.sleep(delay)
        except (urllib.error.URLError, TimeoutError) as error:
            last_error = error
            if attempt == 3:
                raise
            time.sleep(1.0 * (2 ** attempt))
    raise RuntimeError(f"request failed after retries: {last_error}")


def inspect_image(url: str) -> dict:
    payload, content_type = fetch_bytes(url)
    if content_type and not content_type.startswith("image/"):
        raise ValueError(f"non-image content type: {content_type}")
    with Image.open(io.BytesIO(payload)) as image:
        image.verify()
    with Image.open(io.BytesIO(payload)) as image:
        width, height = image.size
        image_format = image.format or "unknown"
        if width < 70 or height < 90:
            raise ValueError(f"image too small: {width}x{height}")
        if width / max(height, 1) > 1.25:
            raise ValueError(f"unexpected landscape cover: {width}x{height}")
    return {"width": width, "height": height, "format": image_format, "bytes": len(payload), "content_type": content_type}


def google_books_candidates(book: dict) -> list[str]:
    query = f"isbn:{book['isbn13']}" if book.get("isbn13") else (
        f"intitle:{book['title']}+inauthor:{book['author']}"
    )
    endpoint = "https://www.googleapis.com/books/v1/volumes?" + urllib.parse.urlencode(
        {"q": query, "maxResults": "8", "printType": "books"}
    )
    payload, _ = fetch_bytes(endpoint, "application/json")
    data = json.loads(payload.decode("utf-8"))
    candidates = []
    wanted = re.sub(r"[^a-z0-9]+", " ", book["title"].lower()).strip()
    for item in data.get("items", []):
        info = item.get("volumeInfo", {})
        found = re.sub(r"[^a-z0-9]+", " ", info.get("title", "").lower()).strip()
        similarity = difflib.SequenceMatcher(None, wanted, found).ratio()
        if similarity < 0.62:
            continue
        links = info.get("imageLinks", {})
        cover = next((links.get(key) for key in ("extraLarge", "large", "medium", "thumbnail", "smallThumbnail") if links.get(key)), None)
        if cover:
            cover = cover.replace("http://", "https://").replace("&edge=curl", "")
            candidates.append((similarity, cover))
    return [url for _, url in sorted(candidates, reverse=True)]


def open_library_candidates(book: dict) -> list[str]:
    params = {
        "title": book["title"],
        "author": book["author"],
        "limit": "10",
        "fields": "title,author_name,cover_i,isbn,edition_key",
    }
    endpoint = "https://openlibrary.org/search.json?" + urllib.parse.urlencode(params)
    payload, _ = fetch_bytes(endpoint, "application/json")
    data = json.loads(payload.decode("utf-8"))
    wanted = re.sub(r"[^a-z0-9]+", " ", book["title"].lower()).strip()
    candidates = []
    for item in data.get("docs", []):
        found = re.sub(r"[^a-z0-9]+", " ", item.get("title", "").lower()).strip()
        similarity = difflib.SequenceMatcher(None, wanted, found).ratio()
        if similarity < 0.62 or not item.get("cover_i"):
            continue
        if book.get("isbn13") and item.get("isbn") and book["isbn13"] not in item["isbn"]:
            # Do not reject a strong title match solely for an alternate edition,
            # but rank the exact ISBN above other editions.
            similarity -= 0.08
        candidates.append((similarity, f"https://covers.openlibrary.org/b/id/{item['cover_i']}-L.jpg?default=false"))
    return [url for _, url in sorted(candidates, reverse=True)]


def verify_book(book: dict) -> dict:
    result = {**book, "verified_url": None, "image": None, "provider": None, "status": "missing", "errors": []}
    source_is_valid = False
    try:
        result["image"] = inspect_image(book["source_url"])
        result["verified_url"] = book["source_url"]
        result["provider"] = urllib.parse.urlparse(book["source_url"]).netloc
        result["status"] = "verified-source"
        source_is_valid = True
    except Exception as error:
        result["errors"].append(f"source: {type(error).__name__}: {error}")
    # Cross-check every title against Google Books, not only broken URLs. When a
    # matching bibliographic result has a valid cover, prefer that title-aware
    # image over an ISBN endpoint that might resolve to the wrong edition.
    providers = (
        ("Open Library search", open_library_candidates, "verified-open-library-match" if source_is_valid else "verified-open-library-fallback", "openlibrary.org"),
        ("Google Books", google_books_candidates, "verified-google-books-match" if source_is_valid else "verified-google-books-fallback", "books.google.com"),
    )
    for provider_name, discover, status, provider_domain in providers:
        try:
            candidates = discover(book)
        except Exception as error:
            candidates = []
            result["errors"].append(f"{provider_name} lookup: {type(error).__name__}: {error}")
        for candidate in candidates:
            try:
                image = inspect_image(candidate)
                result.update({
                    "verified_url": candidate,
                    "image": image,
                    "provider": provider_domain,
                    "status": status,
                })
                return result
            except Exception as error:
                result["errors"].append(f"{provider_name} candidate: {type(error).__name__}: {error}")
    return result


def make_contact_sheet(results: list[dict]) -> None:
    width, height, columns = 160, 235, 5
    rows = (len(results) + columns - 1) // columns
    sheet = Image.new("RGB", (columns * width, rows * height), "#e8edf4")
    draw = ImageDraw.Draw(sheet)
    for position, item in enumerate(results):
        x, y = (position % columns) * width, (position // columns) * height
        label = f"{item['index']:02d} {item['title'][:19]}"
        if item.get("verified_url"):
            try:
                payload, _ = fetch_bytes(item["verified_url"])
                with Image.open(io.BytesIO(payload)) as cover:
                    cover = ImageOps.contain(cover.convert("RGB"), (126, 174))
                    sheet.paste(cover, (x + (width - cover.width) // 2, y + 6))
            except Exception:
                draw.rectangle((x + 25, y + 8, x + 135, y + 182), fill="#263c59")
                draw.text((x + 35, y + 80), "RECHECK", fill="#f3d89a")
        else:
            draw.rectangle((x + 25, y + 8, x + 135, y + 182), fill="#263c59")
            draw.text((x + 35, y + 80), "NO COVER", fill="#f3d89a")
        draw.text((x + 5, y + 188), label, fill="#17243a")
        draw.text((x + 5, y + 207), item["status"], fill="#53647b")
    CONTACT.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(CONTACT, "JPEG", quality=88, optimize=True)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--strict", action="store_true", help="Fail if any title lacks a verified real cover.")
    args = parser.parse_args()
    books = [parse_row(line, i + 1) for i, line in enumerate(section_rows(SOURCE.read_text(encoding="utf-8")))]
    if len(books) != 50:
        raise RuntimeError(f"Expected exactly 50 books in Section 01, found {len(books)}.")
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        results = list(pool.map(verify_book, books))
    results.sort(key=lambda item: item["index"])
    verified = sum(bool(item["verified_url"]) for item in results)
    recovered = sum(item["status"] == "verified-google-books-fallback" for item in results)
    missing = len(results) - verified
    summary = {
        "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "section": "01. Banking fundamentals and bank management",
        "expected": 50,
        "verified_real_covers": verified,
        "verified_from_canonical_source": verified - recovered,
        "recovered_from_google_books": recovered,
        "missing_real_covers": missing,
        "entries": results,
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps({"generated_at": summary["generated_at"], "section": summary["section"], "covers": [
        {"title": item["title"], "author": item["author"], "url": item["verified_url"], "status": item["status"]}
        for item in results
    ]}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    REPORT.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    make_contact_sheet(results)
    print(f"Banking fundamentals cover audit: {verified}/50 real covers verified; {recovered} recovered; {missing} unresolved.")
    print(f"Manifest: {MANIFEST.relative_to(ROOT)}")
    print(f"Report: {REPORT.relative_to(ROOT)}")
    print(f"Contact sheet: {CONTACT.relative_to(ROOT)}")
    for item in results:
        if item["status"] == "missing":
            print(f"UNRESOLVED {item['index']:02d}: {item['title']} — {' | '.join(item['errors'])}")
    if args.strict and missing:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
