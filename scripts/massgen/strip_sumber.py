#!/usr/bin/env python3
"""Cabut bab 'sumber' dari manifest-narasi.json + manifest-visual.json semua konten
(mengikuti README channel: tanpa scene Sumber khusus). Bab sumber selalu terakhir,
jadi startFrame bab lain tidak berubah; totalFrames/totalSeconds dihitung ulang.
"""
import json, os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
n = 0
for ch in ["timenull", "korex", "excode"]:
    base = ROOT / "src/content" / ch
    for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
        lib = d / "lib"
        changed = False
        np_ = lib / "manifest-narasi.json"
        if np_.exists():
            data = json.loads(np_.read_text(encoding="utf-8"))
            before = len(data.get("chapters", []))
            data["chapters"] = [c for c in data.get("chapters", []) if c.get("id") != "sumber"]
            if len(data["chapters"]) != before:
                data["totalFrames"] = sum(c.get("durationFrames", 0) for c in data["chapters"])
                data["totalSeconds"] = round(data["totalFrames"] / 30, 1)
                np_.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
                changed = True
        vp = lib / "manifest-visual.json"
        if vp.exists():
            data = json.loads(vp.read_text(encoding="utf-8"))
            before = len(data.get("chapters", []))
            data["chapters"] = [c for c in data.get("chapters", []) if c.get("id") != "sumber"]
            if len(data["chapters"]) != before:
                vp.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
                changed = True
        if changed: n += 1
print(f"bab sumber dicabut dari {n} konten")
