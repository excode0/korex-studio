#!/usr/bin/env python3
"""Tambahkan seksi 'Panduan Rekam VO' ke lib/story.md semua konten (idempoten).
Isi per README channel: estimasi durasi per beat (tempo channel), naskah bertanda
jeda (/ singkat, // dramatis — hanya di story.md, TIDAK masuk chapters/caption),
panduan pelafalan istilah/nama/akronim terpisah.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
WPM = {"timenull": 135, "korex": 145, "excode": 145}

def load(p, fb=None):
    try: return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception: return fb

def est_sec(lines, wpm):
    words = len(" ".join(lines or []).split())
    return max(3, round(words / (wpm / 60.0)))

def with_pauses(lines):
    out = []
    for line in lines or []:
        parts = re.split(r"(?<=[.!?])\s+", str(line).strip())
        out.append(" / ".join(p for p in parts if p))
    return " //\n".join(out)

for ch in ["timenull", "korex", "excode"]:
    base = CONTENT / ch
    wpm = WPM[ch]
    for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
        sp = d / "lib" / "story.md"
        manifest = load(d / "lib/manifest.json")
        chapters = load(d / "lib/chapters.json")
        if not sp.exists() or not manifest or not chapters: continue
        txt = sp.read_text(encoding="utf-8")
        if "## Panduan Rekam VO" in txt: continue
        beats = [("PROLOG — Hook", [manifest.get("hook", "")])]
        for c in chapters.get("chapters", []):
            beats.append((f"{c.get('chapter','')} — {c.get('headline','')}", c.get("lines", [])))
        beats.append((f"VONIS/JAWABAN — {chapters.get('verdict',{}).get('headline','')}", chapters.get("verdict", {}).get("lines", [])))
        beats.append((f"SESUDAHNYA — {chapters.get('aftermath',{}).get('headline','')}", chapters.get("aftermath", {}).get("lines", [])))
        total = sum(est_sec(ls, wpm) for _, ls in beats)
        rows = "\n".join(f"- ±{est_sec(ls, wpm)} dtk — {name}" for name, ls in beats)
        script = "\n\n".join(f"**{name}**\n\n{with_pauses(ls)}" for name, ls in beats)
        terms = []
        for g in ("cast", "places", "evidence"):
            for it in manifest.get(g, []):
                if it.get("label") and it["label"] not in terms: terms.append(it["label"])
        all_text = manifest.get("hook", "") + " " + " ".join(" ".join(ls) for _, ls in beats)
        acronyms = sorted(set(re.findall(r"\b[A-Z][A-Z0-9]{1,5}\b", all_text)))
        pron = terms + [a for a in acronyms if a not in terms]
        section = f"""
## Panduan Rekam VO (auto — mengikuti README channel {ch})

- Tempo patokan channel: **±{wpm} kata/menit** (tenang). Total estimasi naskah ini **±{total} detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
{rows}

Naskah bertanda jeda (salin untuk rekam):
{script}

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
{chr(10).join('- ' + p for p in pron[:24]) if pron else '- (tidak ada istilah khusus terdeteksi)'}
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
"""
        sp.write_text(txt.rstrip() + "\n" + section, encoding="utf-8")
    print(ch, "story upgrade selesai")
print("SELESAI upgrade_story")
