#!/usr/bin/env python3
"""Buat assets/DOWNLOAD-LIST.txt per konten: daftar footage yang akan diunduh
pemilik proyek sendiri (tahap download/VO/render dikerjakan pemilik).

Sumber data: lib/manifest.json + lib/chapters.json + assets/footage-harvest.json
(laporan panen sebelumnya: URL sumber autentik yang pernah ditemukan tetap
dicantumkan sebagai rekomendasi unduhan langsung).

Prioritas: 5 slot pertama (prolog, bab-1, bab-2 = AUTENTIK spesifik subjek;
vonis, sesudahnya = TEMATIK terkait). Slot bab lain dicantumkan sebagai tambahan.
Tidak mengunduh apa pun dari jaringan — skrip ini hanya membaca file lokal.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
PRIORITY = ["prolog", "bab-1", "bab-2", "vonis", "sesudahnya"]

def load(p, fb=None):
    try: return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception: return fb

def wiki_queries(manifest):
    qs = []
    for group in ("cast", "places", "evidence"):
        for it in manifest.get(group, []):
            if it.get("wikiTitle") and it["wikiTitle"] not in qs:
                qs.append(it["wikiTitle"])
    return qs

def main():
    n = 0
    for ch in ["timenull", "korex", "excode"]:
        base = CONTENT / ch
        for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
            manifest = load(d / "lib/manifest.json")
            chapters = load(d / "lib/chapters.json")
            if not manifest or not chapters: continue
            harvest = load(d / "assets/footage-harvest.json", {"slots": {}})
            hslots = harvest.get("slots", {})
            chap_by_id = {c["id"]: c for c in chapters.get("chapters", [])}
            all_slots = ["prolog"] + [c["id"] for c in chapters.get("chapters", [])] + ["vonis", "sesudahnya"]
            wikis = wiki_queries(manifest)
            title_main = manifest["title"].split("—")[0].strip()
            lines = [
                f"DOWNLOAD LIST — {manifest['slug']} (channel {ch})",
                f"Judul: {manifest['title']}",
                "=" * 72,
                "",
                "Tahap unduhan, VO, dan render dikerjakan pemilik proyek.",
                "Unduh footage ASLI per slot di bawah, lalu taruh di folder ini",
                "dengan nama PERSIS seperti tertulis (mis. prolog.mp4), lalu jalankan:",
                "  npm run footage:check",
                "",
                "Ketentuan footage:",
                "  - AUTENTIK (slot prioritas 1-3): benar-benar menggambarkan subjek bab ini",
                "    (orang/tempat/peristiwa/benda yang disebut narasi) — bukan stok generik.",
                "  - TEMATIK (slot prioritas 4-5): terkait erat konteks bab (lokasi, institusi,",
                "    suasana era) — beri label KONTEKS bila bukan peristiwa aslinya.",
                "  - Format: mp4 disarankan. Webm juga dapat diputar plate Remotion bila",
                "    disimpan sebagai <slot>.mp4 (terverifikasi). Hindari ogg/theora.",
                "  - Ukuran: usahakan <= 45 MB per berkas. Vertikal 1080x1920 ideal,",
                "    16:9 otomatis di-crop cover. Suara asli dibisukan saat render.",
                "  - Bila sumber sebelumnya ditemukan di bawah, unduh langsung dari URL itu.",
                "",
                f"Kueri pencarian subjek (untuk footage autentik): {', '.join(wikis[:4] + [title_main])}",
                "",
            ]
            for idx, slot in enumerate(all_slots):
                prio = slot in PRIORITY[:3] and "AUTENTIK"
                tier = "AUTENTIK (prioritas)" if slot in PRIORITY[:3] else ("TEMATIK (prioritas)" if slot in PRIORITY[3:] else "tambahan")
                if slot == "prolog":
                    head, brief = manifest.get("hook", "")[:140], manifest["title"]
                elif slot == "vonis":
                    head = chapters.get("verdict", {}).get("headline", "")
                    brief = " ".join(chapters.get("verdict", {}).get("lines", []))[:160]
                elif slot == "sesudahnya":
                    head = chapters.get("aftermath", {}).get("headline", "")
                    brief = " ".join(chapters.get("aftermath", {}).get("lines", []))[:160]
                else:
                    c = chap_by_id.get(slot, {})
                    head = c.get("headline", slot)
                    brief = " ".join(c.get("lines", []))[:160]
                lines.append(f"[{idx+1:02d}] {slot}.mp4  —  {tier}")
                lines.append(f"     Subjek bab: {head}")
                lines.append(f"     Isi narasi:  {brief}")
                prev = hslots.get(slot, {})
                if prev.get("sourceUrl"):
                    lines.append(f"     Sumber ditemukan sebelumnya ({prev.get('tier','')}): {prev.get('commonsTitle','')}")
                    lines.append(f"       -> {prev['sourceUrl']}")
                lines.append(f"     Taruh sebagai: assets/{slot}.mp4")
                lines.append("")
            lines.append("Setelah semua berkas ditaruh: npm run footage:check (menyalin ke public/footage + registry).")
            lines.append("Slot tanpa berkas tetap tampil placeholder berlabel — aman untuk render awal.")
            out = d / "assets" / "DOWNLOAD-LIST.txt"
            out.write_text("\n".join(lines) + "\n", encoding="utf-8")
            n += 1
    print(f"DOWNLOAD-LIST.txt dibuat untuk {n} konten")

if __name__ == "__main__":
    main()
