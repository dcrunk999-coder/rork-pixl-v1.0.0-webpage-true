"""Makes the browser-tab icon: the app icon with rounded app-icon corners.

Usage: python3 scripts/make-favicon.py
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images" / "pixl-icon-navy.png"
SIZES = {"pixl-favicon-rounded.png": 64, "pixl-favicon-rounded-192.png": 192}
RADIUS = 0.2237  # iOS app icon corner radius as a share of the side

icon = Image.open(SRC).convert("RGBA")
for name, size in SIZES.items():
    big = size * 8  # draw the mask large, then shrink, for smooth edges
    mask = Image.new("L", (big, big), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, big - 1, big - 1), radius=round(big * RADIUS), fill=255)
    mask = mask.resize((size, size), Image.LANCZOS)
    out = icon.resize((size, size), Image.LANCZOS)
    out.putalpha(mask)
    out.save(ROOT / "public" / name)
    print(name, out.size)
