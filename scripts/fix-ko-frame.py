#!/usr/bin/env python3
"""Korex: bab Footage fullbleed tepi-ke-tepi -> plate berbingkai besar.

Tema Korex terang (cream) sehingga teks chrome gelap tak terbaca di atas foto
fullbleed. Pola Duta Palma versi korex: footage tampil pertama sebagai bingkai
lebar besar di atas latar brand (x60 y340 w960 h860), headline/kicker tetap di
atasnya pada area cream, diagram panel bawah tidak berubah.
Hanya menyentuh segmen makeBabScene pada layout korex.
Pakai: python scripts/fix-ko-frame.py [--apply]
"""
import os
import re
import sys

APPLY = "--apply" in sys.argv
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def bab_span(text):
    i = text.find("function makeBabScene")
    if i < 0:
        return None
    j = text.find("\nfunction make", i + 10)
    k = text.find("\nexport function makeScenes", i + 10)
    ends = [x for x in (j, k) if x > 0]
    return (i, min(ends) if ends else len(text))


changed = 0
skipped = 0
base = os.path.join(ROOT, "src", "content", "korex")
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
    m = re.search(r"<Footage\b[^>]*?/>", seg, re.S)
    if not m or "x={0}" not in m.group(0) or "w={1080}" not in m.group(0):
        skipped += 1
        continue
    tag = m.group(0)
    for attr, val in (("x", 60), ("y", 340), ("w", 960), ("h", 860)):
        tag = re.sub(attr + r"=\{[^}]*\}", f"{attr}={{{val}}}", tag, count=1)
    seg2 = seg[: m.start()] + tag + seg[m.end():]
    changed += 1
    if APPLY:
        open(lp, "w", encoding="utf-8").write(text[:span[0]] + seg2 + text[span[1]:])

print(f"{'DITERAPKAN' if APPLY else 'RENCANA'}: {changed} layout korex -> plate berbingkai, {skipped} dilewati")
