#!/usr/bin/env python3
"""Perbaiki kalimat pertama hook >15 kata (aturan README baru) + pembuka terlarang DNS.
Kalimat pertama diganti, sisa hook dipertahankan persis. Sinkronisasi penuh:
manifest, chapters, manifest-narasi (chunk+timing), manifest-visual, story.md.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent

FIRST = {
 ("timenull", "breivik-utoya-2011"): "22 Juli 2011: bom meledak di Oslo, lalu penembakan di Utøya.",
 ("timenull", "elizabeth-smart"): "Malam 5 Juni 2002, penculik bertopeng masuk kamarnya.",
 ("timenull", "jeffrey-dahmer"): "Apartemen 213 Milwaukee: bau busuk dikeluhkan tetangga, kejahatan mengerikan tersembunyi.",
 ("timenull", "pablo-escobar-medellin"): "Di Medellín, Pablo Escobar membangun takhta kokainnya sendiri.",
 ("timenull", "zodiac-killer"): "‘Ini Zodiac Berbicara.’ Surat-surat itu meneror California sepanjang 1969 — dan pembunuhnya tak pernah ditemukan.",
 ("korex", "coelacanth-ikan-purba"): "1938, nelayan mengangkat ikan biru baja bersirip daging dari laut Afrika Selatan.",
 ("korex", "efek-mpemba-misteri"): "Es krim panas siswa Tanzania ini membeku lebih cepat dari yang dingin.",
 ("korex", "komodo-kadal-terbesar"): "Di NTT hidup kadal raksasa: panjangnya bisa 3 meter.",
 ("korex", "krakatau-1883"): "27 Agustus 1883: ledakan Krakatau terdengar hampir 5.000 kilometer jauhnya.",
 ("korex", "madu-tak-basi"): "Madu Mesir kuno berusia ribuan tahun masih bisa dimakan.",
 ("korex", "mekanisme-antikythera"): "1901, penyelam menemukan mesin astronomi perunggu berusia 2.000 tahun.",
 ("korex", "mimpi-tidur-rem"): "Setiap 90 menit, otakmu memasuki tidur REM yang aneh.",
 ("korex", "piramida-agung-giza"): "Piramida Agung Khufu: tertinggi di dunia selama 3.800 tahun.",
 ("korex", "platipus-indra-listrik"): "1799, ilmuwan mengira platipus itu bohongan: bebek jahitan berang-berang.",
 ("korex", "raja-ampat-surga-laut"): "Pusat kehidupan laut Bumi ada di Papua Barat Daya.",
 ("korex", "sidik-lidah-unik"): "Lidahmu juga punya sidik jari — pola unik di permukaannya.",
 ("korex", "sinyal-wow-1977"): "15 Agustus 1977: sinyal radio 72 detik dari arah bintang samar.",
 ("korex", "stonehenge-batu-misterius"): "Batu Stonehenge berasal dari Wales, 240 kilometer jauhnya.",
 ("korex", "tulang-sekuat-baja"): "Per gram beratnya, tulang menahan beban setara baja.",
 ("korex", "voynich-manuskrip-kode"): "Buku abad ke-15 ini belum bisa dibaca siapa pun.",
 ("excode", "arpanet-paket-pertama"): "29 Oktober 1969: huruf pertama login terkirim — lalu sistem crash.",
 ("excode", "bug-pertama-ngengat"): "9 September 1947: ngengat sungguhan terjebak di relai Mark II.",
 ("excode", "cache-browser-jalan-pintas"): "Kunjungan kedua terasa jauh lebih ringan. Itu kerja cache.",
 ("excode", "cara-kerja-cd"): "Laser mungil membaca musik dari cekungan sekecil rambut.",
 ("excode", "fungsi-hash-satu-arah"): "Dari satu huruf sampai novel, hash selalu menghasilkan sidik jari tetap.",
 ("excode", "gps-jam-angkasa"): "Ponselmu tahu lokasimu sampai hitungan meter — dari jam di langit.",
 ("excode", "kode-biner-nol-satu"): "Foto kucingmu dan novel ini pada akhirnya adalah deretan 0 dan 1.",
 ("excode", "linux-open-source-kernel"): "Agustus 1991, mahasiswa Linus Torvalds mengumumkan proyek hobinya.",
 ("excode", "ram-vs-penyimpanan"): "RAM itu meja kerja: begitu listrik mati, mejanya kosong.",
 ("excode", "vr-headset-dunia-lain"): "Dua layar di depan matamu menipu otak ke ruang lain.",
 ("korex", "amnesia-masa-kecil-anak"): "Hampir semua dewasa tak ingat apa pun sebelum usia 3–4 tahun.",
}
FULL = {
 ("excode", "dns-buku-telepon-internet"): "Komputer sebenarnya buta nama google.com. Tanpa DNS, internet berhenti total. Sistem inilah yang menerjemahkan nama menjadi alamat IP lewat hierarki root, TLD, dan otoritatif — dan cache-nya membuat semua itu terasa instan.",
}

def load(p): return json.loads(Path(p).read_text(encoding="utf-8"))
def save(p, o): Path(p).write_text(json.dumps(o, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def caption_chunks(lines):
    from chunking import caption_chunks as _caption_chunks
    return _caption_chunks(lines)

def frames_est(lines):
    words = len(" ".join(lines or []).split())
    return round(max(6.0, words / 3.4 + 0.9) * 30)

def apply(ch, slug, new_hook):
    base = ROOT / "src/content" / ch / slug / "lib"
    manifest = load(base / "manifest.json")
    old_hook = manifest["hook"]
    if old_hook == new_hook:
        print(f"{ch}/{slug}: sudah sama, dilewati"); return
    manifest["hook"] = new_hook
    save(base / "manifest.json", manifest)
    chapters = load(base / "chapters.json")
    chapters["hook"] = new_hook
    if "hookHeadline" in chapters:
        chapters["hookHeadline"] = new_hook.split(".")[0][:70]
    save(base / "chapters.json", chapters)
    narasi = load(base / "manifest-narasi.json")
    prolog = narasi["chapters"][0]
    old_dur = prolog["durationFrames"]
    new_dur = frames_est([new_hook])
    delta = new_dur - old_dur
    prolog["lines"] = [new_hook]
    prolog["headline"] = new_hook.split(".")[0][:70]
    prolog["durationFrames"] = new_dur
    prolog["chunks"] = [{"index": i, "text": t} for i, t in enumerate(caption_chunks([new_hook]))]
    for c in narasi["chapters"][1:]:
        c["startFrame"] += delta
    narasi["totalFrames"] += delta
    narasi["totalSeconds"] = round(narasi["totalFrames"] / 30, 1)
    save(base / "manifest-narasi.json", narasi)
    visual = load(base / "manifest-visual.json")
    visual["chapters"][0]["durationFrames"] = new_dur
    for c in visual["chapters"][1:]:
        c["startFrame"] = c.get("startFrame", 0) + delta
    save(base / "manifest-visual.json", visual)
    story_p = base / "story.md"
    msg = ""
    if story_p.exists():
        txt = story_p.read_text(encoding="utf-8")
        if old_hook in txt:
            txt = txt.replace(old_hook, new_hook)
            msg = " + story.md"
        old_first = re.split(r"(?<=[.!?])\s+", old_hook.strip(), maxsplit=1)[0]
        new_first = re.split(r"(?<=[.!?])\s+", new_hook.strip(), maxsplit=1)[0]
        # zodiac: kalimat pertama regex mencakup dua kalimat — pakai seluruh blok pengganti
        if old_first in txt and len(old_first) > 20:
            txt = txt.replace(old_first, new_hook.split("  ")[0] if False else new_first)
            msg = " + story.md(guide)"
        # panduan VO memuat naskah bertanda jeda: ganti kalimat pertama lama di sana bila ada
        story_p.write_text(txt, encoding="utf-8")
    print(f"{ch}/{slug}: {len(old_hook)} -> {len(new_hook)} char, delta {delta}f{msg}")

for (ch, slug), new_first in FIRST.items():
    base = ROOT / "src/content" / ch / slug / "lib"
    manifest = load(base / "manifest.json")
    old = manifest["hook"].strip()
    parts = re.split(r"(?<=[.!?])\s+", old, maxsplit=1)
    rest = parts[1] if len(parts) > 1 else ""
    new_hook = new_first + ((" " + rest) if rest else "")
    apply(ch, slug, new_hook)
for (ch, slug), full in FULL.items():
    apply(ch, slug, full)
print("SELESAI fix_first_sentences")
