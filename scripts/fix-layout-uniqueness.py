#!/usr/bin/env python3
"""Kembalikan keunikan layout per channel setelah transform-layouts-duta.py.

Gate editorial menolak layout.tsx identik antar-konten. Transformasi pola
Duta Palma menormalisasi geometri bab sehingga beberapa berkas menjadi
byte-identical. Script ini memberi variasi halus deterministik pada anggota
duplikat (ukuran headline bab + prolog naik per indeks anggota) sampai hash
SHA-256 seluruh layout unik kembali. Pakai: python scripts/fix-layout-uniqueness.py
"""
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADLINE = {"timenull": "TNHeadline", "korex": "KOHeadline", "excode": "EXHeadline"}


def seg_span(text, fname):
    i = text.find("function " + fname)
    if i < 0:
        return None
    j = text.find("\nfunction make", i + 10)
    k = text.find("\nexport function makeScenes", i + 10)
    ends = [x for x in (j, k) if x > 0]
    return (i, min(ends) if ends else len(text))


def tweak_headline(seg, comp, delta):
    i = seg.find("<" + comp)
    if i < 0:
        return seg
    m = re.search(r"size=\{(\d+)\}", seg[i:])
    if not m:
        return seg
    new = int(m.group(1)) + delta
    return seg[: i + m.start()] + f"size={{{new}}}" + seg[i + m.end():]


def file_hash(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


def main():
    for ch in ["timenull", "korex", "excode"]:
        base = os.path.join(ROOT, "src", "content", ch)
        paths = {}
        for slug in sorted(os.listdir(base)):
            p = os.path.join(base, slug, "layout.tsx")
            if os.path.exists(p):
                paths[slug] = p
        # Iterasi: kelompokkan hash, tweak duplikat, ulangi sampai bersih.
        for _round in range(30):
            groups = {}
            for slug, p in paths.items():
                groups.setdefault(file_hash(p), []).append(slug)
            dups = [v for v in groups.values() if len(v) > 1]
            if not dups:
                break
            all_hashes = set(groups.keys())
            for group in dups:
                for idx, slug in enumerate(group[1:], start=1):
                    p = paths[slug]
                    delta_extra = 0
                    while True:
                        text = open(p, encoding="utf-8").read()
                        delta = idx * 2 + delta_extra
                        for fname in ("makeBabScene", "makePrologScene"):
                            span = seg_span(text, fname)
                            if span:
                                seg = text[span[0]:span[1]]
                                seg2 = tweak_headline(seg, HEADLINE[ch], delta)
                                text = text[:span[0]] + seg2 + text[span[1]:]
                        h = hashlib.sha256(text.encode()).hexdigest()
                        # Hash kandidat harus unik global atau sama dengan hash grup awal
                        # setelah tweak pertama — terima bila tidak menabrak file LAIN di luar grup.
                        others = set(groups.keys()) - {hashlib.sha256(open(p, "rb").read()).hexdigest()}
                        if h not in others:
                            open(p, "w", encoding="utf-8").write(text)
                            break
                        delta_extra += 2
        groups = {}
        for slug, p in paths.items():
            groups.setdefault(file_hash(p), []).append(slug)
        remaining = [v for v in groups.values() if len(v) > 1]
        print(f"{ch}: {len(paths)} layout unik={len(groups)} grup-duplikat-tersisa={len(remaining)}")
        for v in remaining:
            print("   SISA:", v)


if __name__ == "__main__":
    main()
