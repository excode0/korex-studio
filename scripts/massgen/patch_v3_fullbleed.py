#!/usr/bin/env python3
"""Upgrade varian layout V3 (seed%4==3) menjadi full-bleed sungguhan:
footage memenuhi kanvas, diagram menjadi panel overlay bawah. KO tetap menjaga
headline navy di zona krem (footage membesar + panel overlay kiri bawah).
Beroperasi pada layout.tsx yang sudah bervariasi+jitter (regex toleran offset).
"""
import hashlib, os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
def v3_slugs(ch):
    base = ROOT / "src/content" / ch
    return [d for d in sorted(os.listdir(base)) if os.path.isdir(base / d) and int(hashlib.md5(d.encode()).hexdigest(), 16) % 4 == 3]

def sub1(text, pattern, repl, slug, label):
    new, n = re.subn(pattern, repl, text, count=1)
    if n == 0 and repl in text:
        return text  # sudah terpasang pada run sebelumnya (idempoten)
    assert n == 1, f"{slug} [{label}]: {n} kemunculan"
    return new

def patch_tn(text, slug):
    text = sub1(text, r"<Footage c=\{c\} chapter=\{chapter\} x=\{0\} y=\{300\} w=\{1080\} h=\{880\} dir=\{dir\} />",
                "<Footage c={c} chapter={chapter} x={0} y={0} w={1080} h={1920} dir={dir} />", slug, "tn-foot")
    text = sub1(text, r'at=\{26\} style=\{\{ position: "absolute", left: \d+, top: \d+, width: 900, height: 360, zIndex: 14 \}\}',
                'at={26} style={{ position: "absolute", left: 90, top: 1240, width: 900, height: 360, zIndex: 14 }}', slug, "tn-rev")
    return text

def patch_ko(text, slug):
    text = sub1(text, r"<Footage c=\{c\} chapter=\{chapter\} x=\{96\} y=\{430\} w=\{900\} h=\{620\} dir=\{dir\} />",
                "<Footage c={c} chapter={chapter} x={60} y={400} w={960} h={760} dir={dir} />", slug, "ko-foot")
    text = sub1(text, r'at=\{14\} style=\{\{ position: "absolute", left: SAFE\.left, top: \d+, width: SAFE\.width, height: \d+, zIndex: 14 \}\}',
                'at={14} style={{ position: "absolute", left: 60, top: 1220, width: 700, height: 340, zIndex: 14 }}', slug, "ko-rev")
    return text

def patch_ex(text, slug):
    text = sub1(text, r"<Footage c=\{c\} chapter=\{chapter\} x=\{SAFE\.left\} y=\{360\} w=\{1020\} h=\{560\} dir=\{dir\} />",
                "<Footage c={c} chapter={chapter} x={0} y={0} w={1080} h={1920} dir={dir} />", slug, "ex-foot")
    text = sub1(text, r'at=\{26\} style=\{\{ position: "absolute", left: \d+, top: \d+, width: 960, height: \d+, zIndex: 14 \}\}',
                'at={26} style={{ position: "absolute", left: 60, top: 1240, width: 960, height: 360, zIndex: 14 }}', slug, "ex-rev")
    text = sub1(text, r"(<EXKicker dir=\{dir\} y=\{146\}>)",
                '<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360, zIndex: 20, background: "rgba(9,9,11,0.55)", pointerEvents: "none" }} />\n        \\1', slug, "ex-scrim")
    return text

PATCH = {"timenull": patch_tn, "korex": patch_ko, "excode": patch_ex}
wanted = sys.argv[1:]
n = 0
for ch in ["timenull", "korex", "excode"]:
    for slug in v3_slugs(ch):
        if slug == "bom-bali-2002": continue  # sudah dipatch manual (perbaikan tag ganda)
        if wanted and slug not in wanted: continue
        p = ROOT / "src/content" / ch / slug / "layout.tsx"
        p.write_text(PATCH[ch](p.read_text(encoding="utf-8"), slug), encoding="utf-8")
        n += 1
print(f"V3 full-bleed diterapkan: {n} konten")
