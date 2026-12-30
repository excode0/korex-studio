#!/usr/bin/env python3
"""Terapkan pola visual Duta Palma ke scene BAB semua channel (Improvement.md):

- timenull: Footage fullbleed 1080x1920 lebih dulu; diagram panel lebar di bawah
  (bab ganjil); baris narasi besar samping (TNNumbered) dihapus -> narasi cukup
  caption bar seperti Duta Palma. Hanya untuk konten yang footage.tsx-nya
  mengimpor foto nyata.
- korex: pola sama dengan brand korex dipertahankan (chrome/headline/dll):
  Footage dipindah mendahului blok diagram + fullbleed; diagram panel bawah;
  BigNumber & baris KOText samping dihapus. Hanya konten berfoto.
- excode: keluarga band pendek (agen-*) -> fullbleed + scrim atas seperti
  keluarga adaptor; keluarga side-by-side (algoritma-*) dipertahankan
  berdampingan dengan ilustrasi tetapi baris EXNumbered dihapus agar narasi
  bersih (caption saja) — berlaku semua konten keluarga itu.

Pakai: python scripts/transform-layouts-duta.py [--apply] [--show contoh-slug]
Default dry-run: hanya mencetak rencana + jumlah file yang akan berubah.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPLY = "--apply" in sys.argv
SHOW = None
for i, a in enumerate(sys.argv):
    if a == "--show" and i + 1 < len(sys.argv):
        SHOW = sys.argv[i + 1]


def bab_segment_span(text):
    i = text.find("function makeBabScene")
    if i < 0:
        return None
    j = text.find("\nfunction make", i + 10)
    k = text.find("\nexport function makeScenes", i + 10)
    ends = [x for x in (j, k) if x > 0]
    return (i, min(ends) if ends else len(text))


def set_attr(tag, attr, value):
    tag = re.sub(attr + r"=\{[^}]*\}|" + attr + r"=\d+", f"{attr}={{{value}}}", tag, count=1)
    return tag


def footage_tag(seg):
    m = re.search(r"<Footage\b[^>]*?/>", seg, re.S)
    return m


def fullbleed(tag_text):
    for attr, val in (("x", 0), ("y", 0), ("w", 1080), ("h", 1920)):
        tag_text = set_attr(tag_text, attr, val)
    return tag_text


def bottom_panel(seg, ch):
    """Reveal diagram -> panel bawah lebar ala Duta Palma (top 1270, h 360)."""
    name = {"timenull": "TNReveal", "korex": "KOReveal", "excode": "EXReveal"}[ch]
    pat = re.compile(r"<" + name + r" at=\{(\d+)\} style=\{\{([^}]*)\}\}")
    m = pat.search(seg)
    if not m:
        return seg, False
    style = m.group(2)
    style = re.sub(r"left: [^,]+", "left: 90", style)
    style = re.sub(r"top: \d+", "top: 1270", style)
    style = re.sub(r"width: (?:\d+|SAFE\.width)", "width: 900", style)
    style = re.sub(r"height: \d+", "height: 360", style)
    seg = seg[: m.start()] + f"<{name} at={{{m.group(1)}}} style={{{{{style}}}}}" + seg[m.end():]
    # Ukuran kanvas Diagram di dalamnya.
    dm = re.search(r"<Diagram\b[^>]*?/>", seg, re.S)
    if dm:
        tag = dm.group(0)
        tag = set_attr(tag, "w", 874)
        tag = set_attr(tag, "h", 332)
        seg = seg[: dm.start()] + tag + seg[dm.end():]
    return seg, True


def remove_line(seg, pattern):
    new = re.sub(pattern + r"\n", "", seg, count=1)
    return new, new != seg


def transform_tn(seg):
    m = footage_tag(seg)
    if not m:
        return seg, "tanpa Footage — dilewati"
    if "w={1080}" in m.group(0) or "w={1080}" in m.group(0).replace(" ", ""):
        return seg, "sudah fullbleed — dilewati"
    seg = seg[: m.start()] + fullbleed(m.group(0)) + seg[m.end():]
    seg, _ = remove_line(seg, r"[ \t]*<div style=\{\{ position: \"absolute\", left: \d+, top: \d+, width: \d+, zIndex: 22 \}\}><TNNumbered [^>]*?/></div>")
    seg, _ = bottom_panel(seg, "timenull")
    return seg, "TN fullbleed"


def transform_ko(seg):
    m = footage_tag(seg)
    if not m:
        return seg, "tanpa Footage — dilewati"
    if "w={1080}" in m.group(0):
        return seg, "sudah fullbleed — dilewati"
    tag = fullbleed(m.group(0))
    seg = seg[: m.start()] + seg[m.end():]
    hm = re.search(r"<KOHeadline[^>]*>[^\n]*\n", seg)
    if not hm:
        return seg, "KOHeadline tak ditemukan — BATAL"
    seg = seg[: hm.end()] + "        " + tag + "\n" + seg[hm.end():]
    seg, _ = remove_line(seg, r"[ \t]*<BigNumber [^\n]*")
    seg, _ = remove_line(seg, r"[ \t]*<div style=\{\{ position: \"absolute\", left: \d+, top: \d+, width: \d+, zIndex: 22 \}\}><KOText [^>]*?/></div>")
    seg, _ = bottom_panel(seg, "korex")
    return seg, "KO fullbleed"


def transform_ex(seg, has_photo):
    m = footage_tag(seg)
    if not m:
        return seg, "tanpa Footage — dilewati"
    tag = m.group(0)
    if "EXNumbered" in seg:
        # Keluarga side-by-side: pertahankan berdampingan, hapus baris narasi besar.
        seg2, _ = remove_line(seg, r"[ \t]*<div style=\{\{ position: \"absolute\", left: \d+, top: \d+, width: \d+, zIndex: 22 \}\}><EXNumbered [^>]*?/></div>")
        return seg2, "EX side-by-side dibersihkan (rows dihapus)"
    if "w={1080}" in tag:
        return seg, "sudah fullbleed — dilewati"
    if not has_photo:
        return seg, "EX band tanpa foto — dilewati"
    seg = seg[: m.start()] + fullbleed(tag) + seg[m.end():]
    # Scrim atas untuk keterbacaan headline (meniru keluarga adaptor).
    km = re.search(r"(<EXKicker[^\n]*\n)", seg)
    if km:
        scrim = '        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360, zIndex: 20, background: "rgba(9,9,11,0.55)", pointerEvents: "none" }} />\n'
        seg = seg[: km.start()] + scrim + seg[km.start():]
    seg, _ = remove_line(seg, r"[ \t]*<div style=\{\{ position: \"absolute\", right: 44, top: 118,[^\n]*")
    seg, _ = bottom_panel(seg, "excode")
    return seg, "EX fullbleed+scrim"


def has_photos(base):
    fp = os.path.join(base, "component", "footage.tsx")
    if not os.path.exists(fp):
        return False
    return "assets/photos/" in open(fp, encoding="utf-8", errors="replace").read()


def main():
    changed = []
    skipped = []
    for ch in ["timenull", "korex", "excode"]:
        base_dir = os.path.join(ROOT, "src", "content", ch)
        for slug in sorted(os.listdir(base_dir)):
            d = os.path.join(base_dir, slug)
            lp = os.path.join(d, "layout.tsx")
            if not os.path.isdir(d) or not os.path.exists(lp):
                continue
            text = open(lp, encoding="utf-8").read()
            span = bab_segment_span(text)
            if not span:
                skipped.append((f"{ch}/{slug}", "tanpa makeBabScene"))
                continue
            seg = text[span[0]:span[1]]
            photo = has_photos(d)
            if ch == "timenull":
                if not photo:
                    skipped.append((f"{ch}/{slug}", "TN tanpa foto"))
                    continue
                new_seg, why = transform_tn(seg)
            elif ch == "korex":
                if not photo:
                    skipped.append((f"{ch}/{slug}", "KO tanpa foto"))
                    continue
                new_seg, why = transform_ko(seg)
            else:
                new_seg, why = transform_ex(seg, photo)
            if new_seg == seg:
                skipped.append((f"{ch}/{slug}", why))
                continue
            if SHOW == slug:
                print("=" * 15, "SEBELUM", slug)
                print(seg)
                print("=" * 15, "SESUDAH", slug)
                print(new_seg)
            changed.append((f"{ch}/{slug}", why))
            if APPLY:
                open(lp, "w", encoding="utf-8").write(text[:span[0]] + new_seg + text[span[1]:])
    print(f"{'DITERAPKAN' if APPLY else 'RENCANA (dry-run)'}: {len(changed)} file berubah, {len(skipped)} dilewati")
    by_why = {}
    for _, w in changed:
        by_why[w] = by_why.get(w, 0) + 1
    for w, n in sorted(by_why.items()):
        print(f"  {w}: {n}")
    for name, why in changed[:5]:
        print("  contoh berubah:", name, "-", why)


if __name__ == "__main__":
    main()
