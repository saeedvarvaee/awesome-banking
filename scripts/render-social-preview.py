from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import math

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "social-preview.png"
W, H = 1200, 630

def font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()

im = Image.new("RGB", (W, H), "#080D17")
px = im.load()
for y in range(H):
    for x in range(W):
        glow = max(0.0, 1 - math.sqrt(((x - 930) / 760) ** 2 + ((y - 270) / 560) ** 2))
        px[x, y] = (int(8 + 5 * glow), int(13 + 13 * glow), int(23 + 22 * glow))

d = ImageDraw.Draw(im, "RGBA")
# Architectural grid and a restrained financial-network motif.
for x in range(40, W, 48):
    d.line((x, 0, x, H), fill=(120, 151, 185, 17), width=1)
for y in range(30, H, 48):
    d.line((0, y, W, y), fill=(120, 151, 185, 17), width=1)

nodes = [(820, 120), (1010, 105), (1110, 230), (930, 300), (1080, 430), (820, 485), (730, 300), (980, 520)]
edges = [(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,0),(0,3),(3,5),(1,4),(2,7),(7,5)]
for a,b in edges:
    d.line((*nodes[a], *nodes[b]), fill=(214,168,95,85), width=2)
for i,(x,y) in enumerate(nodes):
    r = 8 if i in (0,3,5) else 5
    d.ellipse((x-r-9,y-r-9,x+r+9,y+r+9), fill=(214,168,95,22))
    d.ellipse((x-r,y-r,x+r,y+r), fill=(214,168,95,235))

# Brand lockup and editorial typography.
d.rounded_rectangle((72, 66, 122, 116), radius=13, fill=(214,168,95,255))
d.line((84, 100, 96, 82, 108, 100), fill=(8,13,23,255), width=4)
d.line((85, 104, 108, 104), fill=(8,13,23,255), width=4)
d.text((140, 72), "AWESOME BANKING", font=font(23, True), fill="#F5F7FA")
d.text((72, 205), "A GLOBAL MAP OF", font=font(24, True), fill="#D6A85F")
d.text((72, 247), "BANKING KNOWLEDGE", font=font(58, True), fill="#F5F7FA")
d.text((75, 337), "Research. Data. Regulation. Financial infrastructure.", font=font(23), fill="#C5D0DE")
d.text((75, 378), "A curated, multilingual reference for the banking ecosystem.", font=font(20), fill="#8FA1B7")

# Topic strip.
topics = ["CENTRAL BANKING", "RISK & TREASURY", "PAYMENTS", "OPEN FINANCE", "BANKING TECH"]
x = 74
for label in topics:
    box = d.textbbox((0,0), label, font=font(13, True))
    width = box[2] - box[0] + 28
    d.rounded_rectangle((x, 480, x+width, 518), radius=12, outline=(214,168,95,110), fill=(255,255,255,8), width=1)
    d.text((x+14, 491), label, font=font(13, True), fill="#D8E0EA")
    x += width + 10
    if x > 1110:
        break

d.line((74, 560, 1126, 560), fill=(214,168,95,110), width=1)
d.text((75, 578), "35 KNOWLEDGE AREAS  /  7 LANGUAGES  /  OPEN RESOURCE LIBRARY", font=font(14, True), fill="#9EACC0")
d.text((905, 578), "INDEPENDENT  •  CURATED", font=font(12, True), fill="#D6A85F")

OUT.parent.mkdir(parents=True, exist_ok=True)
im.save(OUT, format="PNG", optimize=True)
if OUT.stat().st_size >= 1_000_000:
    raise SystemExit(f"Social preview exceeds GitHub's 1 MB limit: {OUT.stat().st_size} bytes")
print(f"Created {OUT} ({W}x{H}, {OUT.stat().st_size} bytes)")
