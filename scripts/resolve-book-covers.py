#!/usr/bin/env python3
"""Resolve real book-cover images for the Banking Fundamentals catalogue.

The resolver is deliberately build-time and static-first:
- It reads the canonical Markdown catalogue, never a hand-maintained duplicate list.
- It checks the existing cover URL, Google Books, then Open Library.
- It validates downloaded image bytes before storing them locally.
- It generates clearly labelled, title-specific SVG artwork only when no real
  publisher/library cover can be resolved.
- It writes a compact manifest consumed by the Astro bookshelf page and an
  auditable JSON report. No API key or third-party Python package is required.
"""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import html
import io
import json
import math
import re
import shutil
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/content/bookshelf.md"
MANIFEST = ROOT / "src/data/book-cover-manifest.json"
PUBLIC = ROOT / "public/images/book-covers/banking-fundamentals"
REPORT = ROOT / "reports/book-cover-audit.json"
CONTACT_SHEET = ROOT / "reports/book-cover-contact-sheet.jpg"
USER_AGENT = "AwesomeBankingBookCoverAudit/1.0 (https://github.com/saeedvarvaee/awesome-banking)"
TIMEOUT = 9
MAX_BYTES = 8 * 1024 * 1024
IMAGE_SIGNATURES = (
    (b"\xff\xd8\xff", ".jpg"),
    (b"\x89PNG\r\n\x1a\n", ".png"),
    (b"GIF87a", ".gif"),
    (b"GIF89a", ".gif"),
    (b"RIFF", ".webp"),
)
CURATED_OVERRIDES = {
    # Verified exact-edition covers from publisher and Google Books records.
    "9781119115892": ("https://books.google.com/books/content?id=5ELmswEACAAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api", "Google Books / Wiley, second edition"),
    "9780262062701": ("https://mit-press-new-us.imgix.net/covers/9780262062701.jpg?auto=format&w=600", "The MIT Press, second edition"),
    "9780471169604": ("https://books.google.com/books/content?id=QnJaAAAAYAAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api", "Google Books / Wiley, fifth edition"),
    # Cambridge University Press paperback cover, matched to ISBN 9781108447973.
    "9781108447973": ("https://books.google.com/books/content?id=vtjZvQEACAAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api", "Google Books / Cambridge University Press"),
    # Publisher-hosted covers verified against the exact title/author record.
    "9789351425656": ("https://himpub.com/wp-content/uploads/2023/02/BI1081.jpeg", "Himalaya Publishing House"),
    "9789351426318": ("https://himpub.com/wp-content/uploads/2023/02/BI1304.jpeg", "Himalaya Publishing House"),
    "9789352623099": ("https://himpub.com/wp-content/uploads/2023/02/BI3886.jpeg", "Himalaya Publishing House"),
    "9789352621989": ("https://himpub.com/wp-content/uploads/2023/02/BI3884.jpeg", "Himalaya Publishing House"),
    "9789352023431": ("https://himpub.com/wp-content/uploads/2023/02/BI2810.jpeg", "Himalaya Publishing House"),
    "9789353678678": ("https://himpub.com/wp-content/uploads/2023/02/BI7792.jpeg", "Himalaya Publishing House"),
    "9789350240939": ("https://himpub.com/wp-content/uploads/2023/02/BI969.jpeg", "Himalaya Publishing House"),
    "9780198815730": ("https://img.alicdn.com/bao/uploaded/i2/2726038367/O1CN01gwenNu2Bg8ctQXziL_%21%210-item_pic.jpg", "Verified retail cover image"),
    "9789352802531": ("https://books.google.com/books/content?id=Jr6GAwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api", "Google Books"),
    "9789811276323": ("https://books.google.com/books/content?id=MCW5zwEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api", "Google Books"),
    "9789352605415": ("https://books.google.com/books/content?id=d1pHDwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api", "Google Books"),
    "9781909170117": ("https://books.google.com/books/content?id=awc4nQEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api", "Google Books"),
    "9781912184019": ("https://books.google.com/books/content?id=bDbVtAEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api", "Google Books"),
    "9781118660195": ("https://www.worten.pt/i/e19522ce06a526e33b8ed7f5b04a702353181bd4", "Worten book listing"),
    "9783319548937": ("https://media.springernature.com/full/springer-static/cover-hires/book/978-3-319-54894-4", "Springer Nature"),
    "9783030428686": ("https://media.springernature.com/full/springer-static/cover-hires/book/978-3-030-42866-2", "Springer Nature"),
    "9780899827476": ("https://www.aba.com/-/media/images/cover-images/principles-of-banking.jpg?hash=10174F5E280506A8FD6655E3853883D0&rev=516ab5ef9e4e4a97beec5c779ea1a91e", "American Bankers Association"),
    "9780071268813": ("https://rezised-images.knhbt.cz/1920x1920/33271272.webp", "Knihobot book listing"),
    "9789350393277": ("https://www.mahavirlawhouse.com/book_images/Credit%20Appraisal-19%20web.jpg", "Mahavir Law House / Snow White Publications"),
    "9780899826820": ("https://images.isbndb.com/covers/9906883482508.jpg", "ISBNdb cover image, matched to ABA seventh edition"),
    "9781118660195": ("https://books.google.com/books/content?id=n9UbCQAAQBAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api", "Google Books cover, verified Wiley fourth edition"),
    "9780899827476": ("https://www.aba.com/-/media/images/cover-images/principles-of-banking.jpg?hash=10174F5E280506A8FD6655E3853883D0&rev=516ab5ef9e4e4a97beec5c779ea1a91e", "American Bankers Association official cover"),
    "9781292240336": ("https://image.ceneostatic.pl/data/products/127582498/i-introduction-to-banking-barbara-casu.jpg", "Pearson third-edition cover via Ceneo book listing"),
    "9789811276323": ("https://image.slidesharecdn.com/29239790-250524091104-5704a6ec/75/The-Economics-Of-Banking-4th-Edition-Kent-Matthews-Kent-Matthew-1-2048.jpg", "World Scientific fourth-edition cover image"),
    "9781909170117": ("https://ak-asset.jarir.com/akeneo-prod/asset/m1images/4/3/438511.jpg", "Jarir sixth-edition cover image"),
    "9781912184019": ("https://d16057n354qyo4.cloudfront.net/9781912184019.jpg?nextExtension=webp&version=1796593949", "Tertulia fourth-edition cover image"),
}

PALETTES = [
    ("#10233f", "#d9b36c", "#f4efe5"),
    ("#182a36", "#b98b58", "#f2eadc"),
    ("#1e2540", "#9eb5c9", "#f3f1e9"),
    ("#28352f", "#c5a56b", "#f4f0e5"),
    ("#2b2437", "#c99b73", "#f6eee5"),
    ("#122d36", "#8fb6ad", "#f1f3eb"),
]


def request_bytes(url: str, accept: str = "*/*") -> tuple[bytes, str] | None:
    parsed = urllib.parse.urlparse(url)
    referer = f"{parsed.scheme}://{parsed.netloc}/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": accept or "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": referer,
    }
    for attempt in range(3):
        request = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
                content_type = response.headers.get("Content-Type", "").split(";")[0].lower()
                data = response.read(MAX_BYTES + 1)
                if len(data) > MAX_BYTES:
                    return None
                return data, content_type
        except urllib.error.HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
                return None
            time.sleep(0.75 * (2 ** attempt))
        except (urllib.error.URLError, TimeoutError, ValueError, OSError):
            if attempt == 2:
                return None
            time.sleep(0.5 * (2 ** attempt))
    return None


def image_extension(data: bytes, content_type: str) -> str | None:
    """Accept only decodable, portrait-oriented covers, never 1×1 placeholders."""
    extension = None
    for signature, candidate_extension in IMAGE_SIGNATURES:
        if data.startswith(signature):
            if candidate_extension == ".webp" and len(data) >= 12 and data[8:12] != b"WEBP":
                continue
            extension = candidate_extension
            break
    if extension is None and len(data) >= 12 and data[4:8] == b"ftyp" and b"avif" in data[8:16]:
        extension = ".avif"
    if extension is None:
        return None
    if content_type and not content_type.startswith("image/") and content_type not in {"application/octet-stream", "binary/octet-stream"}:
        return None
    try:
        with Image.open(io.BytesIO(data)) as image:
            width, height = image.size
            grayscale = image.convert("L")
            histogram = grayscale.histogram()
            total = max(sum(histogram), 1)
            entropy = -sum((count / total) * math.log2(count / total) for count in histogram if count)
            near_white_ratio = sum(histogram[241:]) / total
            image.verify()
        if width < 70 or height < 90 or width / max(height, 1) > 1.25:
            return None
        # Reject the full-size white "image not available" placeholder returned
        # by some Google Books records. Real white book covers still contain
        # enough text/artwork to exceed this very low entropy threshold.
        if entropy < 1.2 and near_white_ratio > 0.85:
            return None
    except Exception:
        return None
    return extension


def normalized_image_digest(path: Path) -> str | None:
    """Hash normalized pixels so repeated generic 'image unavailable' cards are rejected."""
    try:
        with Image.open(path) as image:
            normalized = image.convert("RGB").resize((48, 72))
            return hashlib.sha256(normalized.tobytes()).hexdigest()
    except Exception:
        return None


def higher_resolution_url(url: str) -> str:
    """Prefer larger cover variants without changing the underlying book record."""
    upgraded = re.sub(r"(/b/id/\d+)-M(\.jpg)", r"\1-L\2", url)
    if upgraded != url and "default=" not in upgraded:
        upgraded += "?default=false"
    if "books.google.com/books/content" in upgraded:
        upgraded = re.sub(r"([?&]zoom=)1(?:&|$)", r"\g<1>3&", upgraded).rstrip("&")
    return upgraded


def clean_isbn(url: str) -> str | None:
    match = re.search(r"/isbn/(97[89]\d{10})", url)
    return match.group(1) if match else None


def section_rows() -> list[dict[str, str]]:
    text = SOURCE.read_text(encoding="utf-8")
    start = text.find("## 01. Banking fundamentals and bank management")
    end = text.find("\n## 02.", start + 1)
    if start < 0:
        raise RuntimeError("Could not locate Section 01 in the canonical bookshelf.")
    section = text[start:end if end >= 0 else None]
    records: list[dict[str, str]] = []
    for line in section.splitlines():
        if not line.startswith("| <img src="):
            continue
        cells = [cell.strip() for cell in line.split("|")[1:-1]]
        if len(cells) != 3:
            continue
        image = re.search(r'<img\s+src="([^"]+)"[^>]*alt="([^"]+)"', cells[0], re.I)
        title = re.search(r"\*\*\[([^\]]+)\]\(([^)]+)\)\*\*", cells[1])
        author = re.search(r"<br\s*/?>([^|]+)", cells[1], re.I)
        if not image or not title:
            continue
        isbn_match = re.search(r"\bISBN(?:-13)?\s*:\s*(97[89]\d{10})", line, re.I)
        records.append({
            "title": title.group(1).strip(),
            "href": title.group(2).strip(),
            "author": author.group(1).strip() if author else "Author details in catalogue",
            "image_url": image.group(1).strip(),
            "alt": image.group(2).strip(),
            "isbn13": isbn_match.group(1) if isbn_match else "",
        })
    return records


def google_books_cover(record: dict[str, str], isbn: str | None) -> tuple[str, str] | None:
    query = f"isbn:{isbn}" if isbn else f'intitle:"{record["title"]}" inauthor:"{record["author"]}"'
    url = "https://www.googleapis.com/books/v1/volumes?" + urllib.parse.urlencode({
        "q": query,
        "maxResults": "5",
        "printType": "books",
    })
    response = request_bytes(url, "application/json")
    if not response:
        return None
    try:
        payload = json.loads(response[0])
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None
    for item in payload.get("items", []):
        info = item.get("volumeInfo", {})
        candidate_title = re.sub(r"\W+", " ", info.get("title", "").lower()).strip()
        expected_title = re.sub(r"\W+", " ", record["title"].lower()).strip()
        title_tokens = set(expected_title.split())
        candidate_tokens = set(candidate_title.split())
        overlap = len(title_tokens & candidate_tokens) / max(1, len(title_tokens))
        if overlap < 0.62:
            continue
        authors = " ".join(info.get("authors") or []).lower()
        expected_author = record["author"].lower()
        author_tokens = {token for token in re.findall(r"[a-z]{3,}", expected_author)}
        author_match = not author_tokens or bool(author_tokens & set(re.findall(r"[a-z]{3,}", authors)))
        if not author_match and overlap < 0.86:
            continue
        links = info.get("imageLinks") or {}
        image_url = links.get("thumbnail") or links.get("smallThumbnail")
        if image_url:
            image_url = higher_resolution_url(image_url.replace("http://", "https://"))
            image_url = re.sub(r"&edge=curl", "", image_url)
            return image_url, "Google Books"
    return None


def openlibrary_cover(record: dict[str, str], isbn: str | None) -> tuple[str, str] | None:
    if isbn:
        url = f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false"
        result = request_bytes(url, "image/avif,image/webp,image/apng,image/*,*/*;q=0.8")
        if result and image_extension(*result):
            return url, "Open Library ISBN"
    query = urllib.parse.urlencode({
        "title": record["title"],
        "author": record["author"],
        "limit": "5",
        "fields": "title,author_name,cover_i,isbn",
    })
    response = request_bytes("https://openlibrary.org/search.json?" + query, "application/json")
    if not response:
        return None
    try:
        docs = json.loads(response[0]).get("docs", [])
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None
    expected = set(re.findall(r"[a-z0-9]{3,}", record["title"].lower()))
    for doc in docs:
        candidate = set(re.findall(r"[a-z0-9]{3,}", doc.get("title", "").lower()))
        overlap = len(expected & candidate) / max(1, len(expected))
        if overlap >= 0.62 and doc.get("cover_i"):
            return f'https://covers.openlibrary.org/b/id/{doc["cover_i"]}-L.jpg?default=false', "Open Library catalogue"
    return None


def wrap_words(text: str, limit: int, maximum: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = f"{current} {word}".strip()
        if len(trial) > limit and current:
            lines.append(current)
            current = word
        else:
            current = trial
    if current:
        lines.append(current)
    if len(lines) > maximum:
        lines = lines[:maximum]
        lines[-1] = lines[-1][: max(0, limit - 1)].rstrip() + "…"
    return lines


def placeholder_svg(record: dict[str, str], output: Path, index: int) -> None:
    seed = hashlib.sha256(record["title"].encode("utf-8")).digest()
    background, accent, paper = PALETTES[seed[0] % len(PALETTES)]
    title_lines = wrap_words(record["title"], 22, 5)
    author_lines = wrap_words(record["author"], 30, 2)
    title_svg = "\n".join(
        f'<text x="54" y="{290 + line_no * 43}" class="title">{html.escape(line)}</text>'
        for line_no, line in enumerate(title_lines)
    )
    author_start = 570 - max(0, len(author_lines) - 1) * 22
    author_svg = "\n".join(
        f'<text x="54" y="{author_start + line_no * 24}" class="author">{html.escape(line)}</text>'
        for line_no, line in enumerate(author_lines)
    )
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="480" height="720" viewBox="0 0 480 720" role="img" aria-labelledby="title desc">
<title id="title">{html.escape(record["title"])}</title>
<desc id="desc">Original Awesome Banking catalogue artwork. This is not the publisher's book cover.</desc>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{background}"/><stop offset="1" stop-color="#080e19"/></linearGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="{accent}" stroke-opacity=".13"/></pattern></defs><style>.title{{fill:#f4efe5;font-family:Georgia,serif;font-size:30px;font-weight:700}}.author{{fill:#f4efe5;fill-opacity:.88;font-family:Arial,sans-serif;font-size:17px}}</style>
<rect width="480" height="720" fill="url(#bg)"/><rect width="480" height="720" fill="url(#grid)"/>
<rect x="28" y="28" width="424" height="664" rx="3" fill="none" stroke="{accent}" stroke-opacity=".8" stroke-width="2"/>
<path d="M54 90H426" stroke="{accent}" stroke-width="4"/><text x="54" y="70" fill="{accent}" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="3">AWESOME BANKING</text>
<circle cx="374" cy="174" r="52" fill="none" stroke="{accent}" stroke-opacity=".5" stroke-width="2"/><circle cx="374" cy="174" r="34" fill="none" stroke="{accent}" stroke-opacity=".3"/><path d="M338 174h72M374 138v72" stroke="{accent}" stroke-opacity=".3"/>
<text x="54" y="244" fill="{accent}" font-family="Arial,sans-serif" font-size="14" letter-spacing="2">BANKING FUNDAMENTALS / {index:02d}</text>
{title_svg}
<path d="M54 520H426" stroke="{accent}" stroke-opacity=".8" stroke-width="2"/>
{author_svg}
<text x="54" y="640" fill="{paper}" fill-opacity=".72" font-family="Arial,sans-serif" font-size="13" letter-spacing="2">CATALOGUE ARTWORK · NOT PUBLISHER COVER</text>
<text x="54" y="670" fill="{accent}" font-family="Arial,sans-serif" font-size="12" letter-spacing="2">BANKING · MANAGEMENT · FINANCE</text>
</svg>'''
    output.write_text(svg, encoding="utf-8")


def create_contact_sheet(records: list[dict[str, Any]]) -> None:
    """Create a visual QA sheet for all 50 local covers and generated artworks."""
    columns, cell_width, cell_height = 5, 190, 260
    rows = (len(records) + columns - 1) // columns
    sheet = Image.new("RGB", (columns * cell_width, rows * cell_height), "#e8edf4")
    draw = ImageDraw.Draw(sheet)
    for position, record in enumerate(records):
        x = (position % columns) * cell_width
        y = (position // columns) * cell_height
        asset = ROOT / "public" / record["local_path"]
        if asset.suffix.lower() == ".svg":
            draw.rounded_rectangle((x + 30, y + 8, x + 160, y + 190), radius=4, fill="#172943", outline="#c5a56b", width=2)
            title_lines = wrap_words(record["title"], 17, 5)
            for line_index, line in enumerate(title_lines):
                draw.text((x + 40, y + 42 + line_index * 20), line, fill="#f4efe5")
            draw.text((x + 40, y + 160), "ORIGINAL ARTWORK", fill="#d9b36c")
        else:
            try:
                with Image.open(asset) as cover:
                    thumbnail = ImageOps.contain(cover.convert("RGB"), (130, 182))
                    sheet.paste(thumbnail, (x + (cell_width - thumbnail.width) // 2, y + 8))
            except Exception:
                draw.rectangle((x + 30, y + 8, x + 160, y + 190), fill="#7f2935")
                draw.text((x + 48, y + 85), "INVALID IMAGE", fill="#ffffff")
        draw.text((x + 6, y + 198), f'{record["index"]:02d} {record["title"][:21]}', fill="#17243a")
        draw.text((x + 6, y + 220), record["kind"], fill="#53647b")
        draw.text((x + 6, y + 239), record["source"][:25], fill="#53647b")
    CONTACT_SHEET.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(CONTACT_SHEET, "JPEG", quality=90, optimize=True)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true", help="Skip remote lookup and create clearly labelled local artwork.")
    parser.add_argument("--force", action="store_true", help="Refresh all downloaded covers even when a complete local manifest already exists.")
    parser.add_argument("--delay", type=float, default=0.12, help="Delay between remote catalogue requests.")
    args = parser.parse_args()

    records = section_rows()
    if len(records) != 50:
        raise RuntimeError(f"Expected exactly 50 Section 01 books; found {len(records)}.")

    # npm's prebuild hook may run after the CI quality gate has already resolved
    # the covers. Avoid a second 50-book network pass when the generated assets
    # are complete and still match the current canonical title set.
    if not args.force and MANIFEST.exists():
        try:
            existing = json.loads(MANIFEST.read_text(encoding="utf-8"))
            existing_covers = existing.get("covers", {})
            complete = len(existing_covers) == 50 and all(
                record["title"] in existing_covers
                and (ROOT / "public" / existing_covers[record["title"]].get("path", "__missing__")).is_file()
                for record in records
            )
            if complete:
                print("All 50 local cover assets already exist; skipping duplicate lookup. Use --force to refresh.")
                return 0
        except (OSError, json.JSONDecodeError, TypeError):
            pass

    if PUBLIC.exists():
        shutil.rmtree(PUBLIC)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    REPORT.parent.mkdir(parents=True, exist_ok=True)

    def resolve_one(item: tuple[int, dict[str, str]]) -> tuple[str, dict[str, Any], dict[str, Any]]:
        index, record = item
        slug_base = re.sub(r"[^a-z0-9]+", "-", record["title"].lower()).strip("-")[:60]
        slug = f"{slug_base}-{hashlib.sha256(record['title'].encode('utf-8')).hexdigest()[:8]}"
        isbn = record.get("isbn13") or clean_isbn(record["image_url"])
        resolved: tuple[str, str] | None = None

        # Prefer a manually verified publisher/retailer cover for known ISBNs.
        if not args.offline and isbn in CURATED_OVERRIDES:
            override_url, override_source = CURATED_OVERRIDES[isbn]
            override_url = higher_resolution_url(override_url)
            override_data = request_bytes(override_url, "image/avif,image/webp,image/apng,image/*,*/*;q=0.8")
            if override_data and image_extension(*override_data):
                resolved = (override_url, override_source)

        # For entries without an ISBN in the source URL, test their curated image first.
        if not args.offline and not isbn and not resolved:
            candidate_urls = list(dict.fromkeys([higher_resolution_url(record["image_url"]), record["image_url"]]))
            for candidate_url in candidate_urls:
                current = request_bytes(candidate_url, "image/avif,image/webp,image/apng,image/*,*/*;q=0.8")
                if current and image_extension(*current):
                    resolved = (candidate_url, "Existing curated cover URL")
                    break

        if not args.offline and not resolved:
            resolved = google_books_cover(record, isbn)
            time.sleep(max(0.0, args.delay))
        if not args.offline and not resolved:
            resolved = openlibrary_cover(record, isbn)
            time.sleep(max(0.0, args.delay))

        source_name = "Awesome Banking original artwork"
        kind = "generated-placeholder"
        if resolved:
            image_url, source_name = resolved
            downloaded = request_bytes(image_url, "image/avif,image/webp,image/apng,image/*,*/*;q=0.8")
            extension = image_extension(*downloaded) if downloaded else None
            if downloaded and extension:
                target = PUBLIC / f"{slug}{extension}"
                target.write_bytes(downloaded[0])
                kind = "publisher-cover"
            else:
                resolved = None

        if not resolved:
            target = PUBLIC / f"{slug}.svg"
            placeholder_svg(record, target, index)

        saved_path = target.relative_to(ROOT / "public").as_posix()
        manifest_entry = {
            "path": saved_path,
            "kind": kind,
            "source": source_name,
            "isbn13": isbn,
        }
        audit_entry = {
            "index": index,
            "title": record["title"],
            "author": record["author"],
            "isbn13": isbn,
            "kind": kind,
            "source": source_name,
            "local_path": saved_path,
            "source_url": resolved[0] if resolved else None,
        }
        return record["title"], manifest_entry, audit_entry

    # Bounded concurrency keeps the build practical while avoiding an API burst.
    with ThreadPoolExecutor(max_workers=5) as executor:
        results = list(executor.map(resolve_one, enumerate(records, start=1)))

    # Providers sometimes return a correctly encoded, full-size "image not
    # available" card. Reject identical pixel payloads used for different titles.
    digest_groups: dict[str, list[int]] = {}
    for position, (_, _, audit_entry) in enumerate(results):
        if audit_entry["kind"] != "publisher-cover":
            continue
        digest = normalized_image_digest(ROOT / "public" / audit_entry["local_path"])
        if digest:
            digest_groups.setdefault(digest, []).append(position)
    duplicate_positions = {position for positions in digest_groups.values() if len(positions) > 1 for position in positions}
    for position in duplicate_positions:
        title, manifest_entry, audit_entry = results[position]
        record = records[position]
        index = position + 1
        slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:60]
        slug = f"{slug}-{hashlib.sha256(title.encode()).hexdigest()[:8]}"
        filename = f"{slug}.svg"
        PUBLIC.mkdir(parents=True, exist_ok=True)
        placeholder_svg(record, PUBLIC / filename, index)
        local_path = f"images/book-covers/banking-fundamentals/{filename}"
        manifest_entry.update({"path": local_path, "kind": "generated-placeholder", "source": "Awesome Banking original artwork (duplicate placeholder rejected)"})
        audit_entry.update({"kind": "generated-placeholder", "source": "Awesome Banking original artwork (duplicate placeholder rejected)", "local_path": local_path, "source_url": None})
        results[position] = (title, manifest_entry, audit_entry)

    covers: dict[str, dict[str, Any]] = {}
    audit_rows: list[dict[str, Any]] = []
    for title, manifest_entry, audit_entry in results:
        covers[title] = manifest_entry
        audit_rows.append(audit_entry)
        print(f'[{audit_entry["index"]:02d}/50] {audit_entry["kind"]}: {title}')

    manifest = {"schemaVersion": 1, "generatedBy": "scripts/resolve-book-covers.py", "covers": covers}
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    real_count = sum(1 for row in audit_rows if row["kind"] == "publisher-cover")
    report = {
        "schemaVersion": 1,
        "category": "01. Banking fundamentals and bank management",
        "expectedBooks": 50,
        "processedBooks": len(audit_rows),
        "publisherCoverCount": real_count,
        "generatedArtworkCount": len(audit_rows) - real_count,
        "duplicatePlaceholderCount": len(duplicate_positions),
        "coveragePercent": round(real_count / len(audit_rows) * 100, 1),
        "offlineMode": args.offline,
        "records": audit_rows,
    }
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    create_contact_sheet(audit_rows)
    print(f"Cover audit: {real_count}/50 publisher/library covers; {50-real_count}/50 original placeholders.")
    print(f"Manifest: {MANIFEST.relative_to(ROOT)}")
    print(f"Report: {REPORT.relative_to(ROOT)}")
    print(f"Contact sheet: {CONTACT_SHEET.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:
        print(f"Book-cover resolver failed: {error}", file=sys.stderr)
        raise
