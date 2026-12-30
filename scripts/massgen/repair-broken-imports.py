#!/usr/bin/env python3
"""Perbaiki footage.tsx yang mengimpor berkas foto yang sudah tidak ada.

Dipakai setelah harvest_subjects mencabut foto salah-subjek: untuk tiap
footage.tsx dengan impor hilang —
  - sebagian entri PHOTOS rusak: hapus impor+entri, alihkan BY_CHAPTER
    yang menunjuknya ke entri tersisa pertama;
  - semua entri rusak: tulis ulang footage.tsx sebagai placeholder engine.
Konten dengan penanda "File:" (spektator custom) tidak disentuh.
Pakai: python scripts/massgen/repair-broken-imports.py
"""
import os
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import engine  # noqa: E402

ROOT = HERE.parent.parent
CONTENT = ROOT / "src" / "content"

broken_total = 0
for ch in ("timenull", "korex", "excode"):
    base_dir = CONTENT / ch
    for slug in sorted(os.listdir(base_dir)):
        d = base_dir / slug
        fp = d / "component" / "footage.tsx"
        if not fp.exists():
            continue
        text = fp.read_text(encoding="utf-8", errors="replace")
        if "File:" in text:
            continue
        imports = dict(re.findall(r'import (photo\d+) from "\.\./assets/photos/([^"]+)";', text))
        if not imports:
            continue
        broken_vars = {v for v, f in imports.items() if not (d / "assets" / "photos" / f).exists()}
        if not broken_vars:
            continue
        broken_total += len(broken_vars)
        # kunci PHOTOS per variabel impor
        key_by_var = {}
        for key, var in re.findall(r'"([^"]+)": \{\s*\n\s*photo: \{ src: assetUrl\((photo\d+)\)', text):
            key_by_var[var] = key
        broken_keys = {key_by_var[v] for v in broken_vars if v in key_by_var}
        all_keys = set(key_by_var.values())
        surviving = [k for k in key_by_var.values() if k not in broken_keys]
        if not surviving:
            doc = engine.load(d / "lib" / "chapters.json")
            manifest = engine.load(d / "lib" / "manifest.json")
            if doc and manifest:
                fp.write_text(engine.footage_tsx(ch, slug, manifest, doc, []), encoding="utf-8")
                print(f"{ch}/{slug}: semua foto hilang -> placeholder")
            continue
        new_text = text
        for v in broken_vars:
            new_text = re.sub(r'^import ' + v + r' from "[^"]+";\n', "", new_text, count=1, flags=re.M)
        for k in broken_keys:
            new_text = re.sub(r'^  "' + re.escape(k) + r'": \{.*?^  \},\n', "", new_text, count=1, flags=re.M | re.S)
        first = surviving[0]
        for k in broken_keys:
            new_text = new_text.replace(f'"{k}"', f'"{first}"')
        if new_text != text:
            fp.write_text(new_text, encoding="utf-8")
            print(f"{ch}/{slug}: dibuang {sorted(broken_keys)} -> dialihkan ke {first}")

print(f"total impor rusak ditangani: {broken_total}")
