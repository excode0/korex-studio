#!/usr/bin/env python3
"""Kembalikan bab 'sumber' (terakhir) ke manifest-narasi + manifest-visual semua konten,
mengikuti README channel revisi: SUMBER wajib tampil visual di akhir video.
Durasi dihitung dengan rumus estimasi yang sama seperti generator awal.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent

def load(p): return json.loads(Path(p).read_text(encoding="utf-8"))
def save(p, o): Path(p).write_text(json.dumps(o, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def caption_chunks(lines):
    from chunking import caption_chunks as _caption_chunks
    return _caption_chunks(lines)

def frames_est(lines):
    words = len(" ".join(lines or []).split())
    return round(max(6.0, words / 3.4 + 3.2) * 30)

n = 0
for ch in ["timenull", "korex", "excode"]:
    base = ROOT / "src/content" / ch
    for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
        lib = d / "lib"
        manifest = load(lib / "manifest.json")
        lines = [f"{s['publisher']} — {s['label']}" for s in manifest.get("sources", [])]
        narasi_p = lib / "manifest-narasi.json"
        visual_p = lib / "manifest-visual.json"
        narasi = load(narasi_p)
        visual = load(visual_p)
        if narasi["chapters"] and narasi["chapters"][-1]["id"] == "sumber":
            continue
        dur = frames_est(lines)
        start = narasi.get("totalFrames", sum(c.get("durationFrames", 0) for c in narasi["chapters"]))
        chunks = caption_chunks(lines)
        narasi["chapters"].append({
            "id": "sumber", "kind": "sources", "chapter": "SUMBER", "day": 0,
            "dateLabel": "Daftar bacaan", "headline": "Bahan bacaannya", "lines": lines,
            "audioSec": None, "startFrame": start, "durationFrames": dur,
            "chunks": [{"index": i, "text": t} for i, t in enumerate(chunks)],
        })
        narasi["totalFrames"] = start + dur
        narasi["totalSeconds"] = round(narasi["totalFrames"] / 30, 1)
        save(narasi_p, narasi)
        visual["chapters"].append({
            "id": "sumber", "startFrame": start, "durationFrames": dur,
            "visualType": "custom-illustration", "bespoke": True,
            "director": {"objective": "Menutup video dengan daftar sumber yang bisa diverifikasi.",
                         "subject": manifest.get("title", ""), "action": "Daftar referensi ditampilkan sebagai penutup visual.",
                         "emotion": "Tenang", "composition": "typography", "camera": "static",
                         "medium": "motion-graphic", "motionEvents": ["scene-progress"],
                         "transitionIn": "dip-to-black", "transitionOut": "dip-to-black"},
            "events": [{"frame": start, "action": "chapter-start"}, {"frame": start + max(0, dur - 1), "action": "chapter-end"}],
            "cues": [],
        })
        save(visual_p, visual)
        n += 1
print(f"bab sumber dikembalikan ke {n} konten")
