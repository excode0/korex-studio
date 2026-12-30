"""Downscale a PNG for inspection, or build a labelled side-by-side grid.
Usage:
  python scripts/preview-image.py make out/v2-before/magelang-375.png out/preview.png [width]
  python scripts/preview-image.py grid out/pair.jpg label:before.png label:after.png ...
"""
import sys
from PIL import Image, ImageDraw

def fit(path, width):
    im = Image.open(path).convert("RGB")
    h = round(im.height * width / im.width)
    return im.resize((width, h), Image.LANCZOS)

def make(src, dst, width=540):
    fit(src, int(width)).save(dst, quality=88)
    print("wrote", dst)

def grid(dst, pairs, width=360):
    # pairs: label=left.png::right.png
    tiles = []
    for item in pairs:
        label, rest = item.split("=", 1)
        left, right = rest.split("::")
        tiles.append((label, fit(left, width), fit(right, width)))
    pad, cap = 12, 46
    w = width * 2 + pad * 3
    h = sum(t[1].height + cap + pad for t in tiles) + pad
    canvas = Image.new("RGB", (w, h), (8, 10, 14))
    d = ImageDraw.Draw(canvas)
    y = pad
    for label, a, b in tiles:
        d.text((pad, y + 14), label, fill=(233, 226, 208))
        y += cap
        canvas.paste(a, (pad, y))
        canvas.paste(b, (pad * 2 + width, y))
        y += a.height + pad
    canvas.save(dst, quality=88)
    print("wrote", dst, canvas.size)

if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "make":
        make(sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 540)
    elif mode == "grid":
        grid(sys.argv[2], sys.argv[3:])
