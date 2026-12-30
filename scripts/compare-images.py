"""Compare BEFORE/AFTER stills at identical frames; write metrics + labelled montage.
Usage: python scripts/compare-images.py
Reads out/v2-before/<name>-<frame>.png and out/v2-after/<name>-<frame>.png.
Writes docs/before-after-v2-1.jpg, docs/before-after-v2-2.jpg, out/v2-benchmark/metrics.csv.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops, ImageStat

PAIRS = [
    ("375 Magelang", "magelang", 375),
    ("705 Perintah", "perintah", 705),
    ("1045 Skenario", "skenario", 1045),
    ("2860 CCTV", "cctv", 2860),
    ("3870 Sidang", "sidang", 3870),
    ("4330 Vonis awal", "vonisawal", 4330),
    ("365 Jessica", "jessica", 365),
]

ROOT = Path(__file__).resolve().parent.parent
BEFORE = ROOT / "out/v2-before"
AFTER = ROOT / "out/v2-after"
METRICS = ROOT / "out/v2-benchmark"
METRICS.mkdir(parents=True, exist_ok=True)


def load(path):
    return Image.open(path).convert("RGB")


def metrics(a, b):
    diff = ImageChops.difference(a, b)
    stat = ImageStat.Stat(diff)
    mean = sum(stat.mean) / 3 / 255 * 100
    # fraction of pixels whose channel difference exceeds 24/255 (visible change)
    gray = diff.convert("L")
    hist = gray.histogram()
    total = sum(hist)
    changed = sum(hist[24:]) / total * 100
    return mean, changed


def tile(path, width):
    return load(path).resize((width, round(load(path).height * width / load(path).width)), Image.LANCZOS)


rows = []
for label, name, frame in PAIRS:
    bp = BEFORE / f"{name}-{frame}.png"
    ap = AFTER / f"{name}-{frame}.png"
    if not bp.exists() or not ap.exists():
        rows.append((label, frame, None, None, "MISSING"))
        continue
    a, b = load(bp), load(ap)
    m, changed = metrics(a, b)
    rows.append((label, frame, m, changed, "ok"))

print(f"{'scene':<16}{'frame':>6}{'meanAbsDiff%':>14}{'pixelsChanged%':>16}")
for label, frame, m, changed, status in rows:
    if m is None:
        print(f"{label:<16}{frame:>6}{'—':>14}{'—':>16}  {status}")
    else:
        print(f"{label:<16}{frame:>6}{m:>14.2f}{changed:>16.2f}")

with open(METRICS / "metrics.csv", "w", encoding="utf-8") as f:
    f.write("scene,frame,mean_abs_diff_pct,pixels_changed_pct,status\n")
    for label, frame, m, changed, status in rows:
        f.write(f"\"{label}\",{frame},{'' if m is None else f'{m:.2f}'},{'' if changed is None else f'{changed:.2f}'},{status}\n")


def montage(items, dst, width=330):
    if not items:
        return
    pad, cap = 14, 52
    h = tile(items[0][1], width).height
    w = width * 2 + pad * 3
    canvas = Image.new("RGB", (w, (h + cap + pad) * len(items) + pad), (8, 10, 14))
    d = ImageDraw.Draw(canvas)
    y = pad
    for label, bp, ap in items:
        d.text((pad, y + 16), f"{label}   —   BEFORE (kiri)  /  AFTER (kanan)", fill=(244, 240, 232))
        y += cap
        canvas.paste(tile(bp, width), (pad, y))
        canvas.paste(tile(ap, width), (pad * 2 + width, y))
        y += h + pad
    canvas.save(dst, quality=88)
    print("wrote", dst.relative_to(ROOT), canvas.size)


def existing(items):
    out = []
    for label, name, frame in items:
        bp = BEFORE / f"{name}-{frame}.png"
        ap = AFTER / f"{name}-{frame}.png"
        if bp.exists() and ap.exists():
            out.append((f"{frame} · {label.split(' ', 1)[1]}", bp, ap))
    return out


montage(existing(PAIRS[:4]), ROOT / "docs/before-after-v2-1.jpg")
montage(existing(PAIRS[4:]), ROOT / "docs/before-after-v2-2.jpg")
