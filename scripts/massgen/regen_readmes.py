#!/usr/bin/env python3
"""Regenerasi assets/README.txt semua konten mengikuti format wajib README channel:
DAFTAR FOOTAGE — slug, per slot: File / Slot-Posisi / Durasi min / Deskripsi /
Kata kunci / Alternatif. Slot prioritas 1-3 = AUTENTIK, 4-5 = TEMATIK.
Sumber: manifest + chapters + manifest-narasi (timing) + footage-harvest.json (bila ada).
Tidak mengunduh apa pun.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
PRIORITY = ["prolog", "bab-1", "bab-2", "vonis", "sesudahnya"]

def load(p, fb=None):
    try: return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception: return fb

def fmt_time(frames):
    s = frames / 30.0
    return f"{int(s // 60)}:{int(round(s % 60)):02d}" if s >= 60 else f"{s:.1f} dtk"

for ch in ["timenull", "korex", "excode"]:
    base = CONTENT / ch
    for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
        manifest = load(d / "lib/manifest.json")
        chapters = load(d / "lib/chapters.json")
        narasi = load(d / "lib/manifest-narasi.json", {"chapters": []})
        harvest = load(d / "assets/footage-harvest.json", {"slots": {}})
        if not manifest or not chapters: continue
        timing = {c["id"]: c for c in narasi.get("chapters", [])}
        chap_by_id = {c["id"]: c for c in chapters.get("chapters", [])}
        slots = ["prolog"] + [c["id"] for c in chapters.get("chapters", [])] + ["vonis", "sesudahnya"]
        wikis = []
        for g in ("cast", "places", "evidence"):
            for it in manifest.get(g, []):
                if it.get("wikiTitle") and it["wikiTitle"] not in wikis: wikis.append(it["wikiTitle"])
        lines = [
            f"DAFTAR FOOTAGE — {manifest['slug']}",
            "Taruh file MP4 di folder ini dengan nama persis sesuai kolom File.",
            "Setelah file ditambahkan, jalankan: npm run footage:check",
            "",
            "Slot prioritas (5 pertama): 3 AUTENTIK (subjek bab sebenarnya) + 2 TEMATIK terkait.",
            "Slot tambahan sesudahnya mengikuti urutan bab di chapters.json.",
            "",
        ]
        for i, slot in enumerate(slots):
            t = timing.get(slot, {})
            start = fmt_time(t.get("startFrame", 0))
            dur_s = (t.get("durationFrames", 240) or 240) / 30.0
            dur_min = max(4, round(dur_s * 0.7))
            if slot == "prolog":
                head = manifest["title"]
                brief = manifest.get("hook", "")[:130]
                pos = f"Full-bleed 9:16 (1080x1920), {start}–{fmt_time((t.get('startFrame',0)+(t.get('durationFrames',240) or 240)))}"
            elif slot == "vonis":
                head = chapters.get("verdict", {}).get("headline", slot)
                brief = " ".join(chapters.get("verdict", {}).get("lines", []))[:130]
                pos = f"Sesuai layout bab penutup, mulai {start}"
            elif slot == "sesudahnya":
                head = chapters.get("aftermath", {}).get("headline", slot)
                brief = " ".join(chapters.get("aftermath", {}).get("lines", []))[:130]
                pos = f"Sesuai layout sesudahnya, mulai {start}"
            else:
                c = chap_by_id.get(slot, {})
                head = c.get("headline", slot)
                brief = " ".join(c.get("lines", []))[:130]
                pos = f"Sesuai layout bab ini, mulai {start}"
            tier = "AUTENTIK (prioritas)" if slot in PRIORITY[:3] else ("TEMATIK (prioritas)" if slot in PRIORITY[3:] else "tambahan")
            prev = harvest.get("slots", {}).get(slot, {})
            keywords = wikis[:3] + ([head] if head else [])
            kw = '", "'.join(re.sub(r"\s+", " ", k)[:48] for k in keywords if k)
            alt = "Foto arsip/publik di assets/photos/ (jika video belum ada)"
            lines += [
                f"[ ] File       : {slot}.mp4",
                f"    Slot/Posisi: {pos} — {tier}",
                f"    Durasi min : {dur_min} detik",
                f"    Deskripsi  : {head} — {brief}",
                f"    Kata kunci : \"{kw}\"",
            ]
            if prev.get("sourceUrl"):
                lines.append(f"    Sumber pernah ditemukan ({prev.get('tier','')}): {prev.get('sourceUrl')}")
                lines.append(f"    Catatan    : {prev.get('commonsTitle','')} — verifikasi isi sebelum memakai; pastikan benar-benar menggambarkan subjek.")
            else:
                lines.append(f"    Alternatif : {alt}")
            lines.append("")
        out = d / "assets" / "README.txt"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text("\n".join(lines), encoding="utf-8")
    print(ch, "README selesai")
print("SELESAI regen_readmes")
