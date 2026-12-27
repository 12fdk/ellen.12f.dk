#!/usr/bin/env python3
"""Makes public/img from the renders and the live App Store screens. Needs Pillow with AVIF.

    python3 tools/pictures.py <folder from tools/render/render-all.sh> <work folder for App Store screens>
"""
import json
import sys
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

out = Path(__file__).parent.parent / "public" / "img"
renders, work = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
work.mkdir(parents=True, exist_ok=True)
SHAPES = ["triangle", "arrow", "english", "european", "diamond", "plus", "circle"]


def save(im, name, q):
    im.save(out / name, quality=q, speed=2)
    print(name, im.size, f"{(out / name).stat().st_size // 1024} KB")


def smooth_shadow(im):
    """The renderer leaves noise in the soft shadow. Blur the alpha there, keep the object sharp."""
    a = im.getchannel("A")
    solid = a.point(lambda v: 255 if v > 246 else 0).filter(ImageFilter.MaxFilter(5))
    im.putalpha(Image.composite(a, a.filter(ImageFilter.GaussianBlur(im.width / 160)), solid))
    return im


def load(name):
    return Image.open(renders / f"{name}.png").convert("RGBA")


for s in SHAPES:
    if (renders / f"{s}-empty.png").exists():
        save(smooth_shadow(load(f"{s}-empty")), f"{s}-empty.avif", 58)
    if (renders / f"{s}-start.png").exists():
        save(smooth_shadow(load(f"{s}-start")).resize((720, 720), Image.LANCZOS), f"{s}-start.avif", 58)

sheet = Image.new("RGBA", (6 * 192, 192))
for v in range(6):
    ball = load(f"marble-{v}").resize((192, 192), Image.LANCZOS)
    sheet.paste(ball, (v * 192, 0))
save(sheet, "marbles.avif", 70)
save(load("shadow").filter(ImageFilter.GaussianBlur(3)).resize((160, 160), Image.LANCZOS), "shadow.avif", 60)
strip = smooth_shadow(load("strip-empty")).crop((0, 275, 1100, 825)).resize((900, 450), Image.LANCZOS)
save(strip, "strip.avif", 58)
if (renders / "tilt-won.png").exists():
    save(smooth_shadow(load("tilt-won")).resize((1600, 1156), Image.LANCZOS), "tilt.avif", 58)

# App Store screens: cut the phone out of the framed picture
for lang, country in {"en": "us", "de": "de", "es": "es", "fr": "fr", "nl": "nl"}.items():
    app = json.load(urllib.request.urlopen(f"https://itunes.apple.com/lookup?id=6760114432&country={country}"))["results"][0]
    for name, n in {"daily": 2, "stats": 3, "won": 4}.items():
        f = work / f"{lang}-{name}.png"
        if not f.exists():
            urllib.request.urlretrieve(app["screenshotUrls"][n].rsplit("/", 1)[0] + "/1320x2868bb.png", f)
        im = Image.open(f).convert("RGB").crop((60, 357, 1256, 2850))
        flat = im.copy()
        for corner in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
            ImageDraw.floodfill(flat, corner, (255, 0, 255), thresh=70)
        mask = Image.new("L", im.size, 255)
        mask.putdata([0 if p == (255, 0, 255) else 255 for p in flat.get_flattened_data()])
        im.putalpha(mask.filter(ImageFilter.MinFilter(5)))
        save(im.resize((560, 1167), Image.LANCZOS), f"{name}-{lang}.avif", 60)
    if lang == "en":
        f = work / "icon.png"
        urllib.request.urlretrieve(app["artworkUrl512"].rsplit("/", 1)[0] + "/1024x1024bb.png", f)
        for size in (64, 180):
            Image.open(f).convert("RGB").resize((size, size), Image.LANCZOS).save(out / f"icon-{size}.png", optimize=True)
