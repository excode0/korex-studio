#!/usr/bin/env python3
"""EXCODE: tampilkan panel Diagram di SEMUA bab (bukan hanya bab ganjil).

Tech explainer hidup dari ilustrasi; bab genap sebelumnya hanya foto+caption.
Segmen makeBabScene: kondisi `{Number(chapter.id.replace("bab-", "")) % 2 === 1 ?`
menjadi `{true ?` — panel selalu tampil. TN/KO tidak diubah (pola Duta Palma).
Pakai: python scripts/fix-ex-diagram.py [--apply]
"""
import os
import re
import sys

APPLY = "--apply" in sys.argv
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COND = 'Number(chapter.id.replace("bab-", "")) % 2 === 1 ?'


def bab_span(text):
    i = text.find("function makeBabScene")
    if i < 0:
        return None
    j = text.find("\nfunction make", i + 10)
    k = text.find("\nexport function makeScenes", i + 10)
    ends = [x for x in (j, k) if x > 0]
    return (i, min(ends) if ends else len(text))


changed = skipped = 0
base = os.path.join(ROOT, "src", "content", "excode")
for slug in sorted(os.listdir(base)):
    lp = os.path.join(base, slug, "layout.tsx")
    if not os.path.exists(lp):
        continue
    text = open(lp, encoding="utf-8").read()
    span = bab_span(text)
    if not span:
        skipped += 1
        continue
    seg = text[span[0]:span[1]]
    if COND not in seg:
        skipped += 1
        continue
    seg2 = seg.replace(COND, "true ?", 1)
    changed += 1
    if APPLY:
        open(lp, "w", encoding="utf-8").write(text[:span[0]] + seg2 + text[span[1]:])

print(f"{'DITERAPKAN' if APPLY else 'RENCANA'}: {changed} layout excode diagram-semua-bab, {skipped} dilewati")
