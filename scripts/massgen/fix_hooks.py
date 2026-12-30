#!/usr/bin/env python3
"""Tulis ulang hook terlemah (skor engagement gate) dengan sinkronisasi penuh:
manifest.json, chapters.json, manifest-narasi.json (chunk + geser startFrame),
manifest-visual.json (durasi prolog + geser), story.md.
Fakta/angka dalam hook baru diambil dari isi manifest konten yang sama.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
NEW_HOOKS = {
 ("excode", "cache-browser-jalan-pintas"): "Kunjungan kedua ke situs yang sama bisa terasa jauh lebih ringan — bukan sulap, itu cache. Browser menyimpan salinan gambar dan skripnya, lalu bertanya satu hal ke server lewat ETag: masih sama? Jawabannya singkat saja, 304, bukan halaman utuh yang diunduh ulang.",
 ("excode", "captcha-bukan-tes"): "Klik gambar bus di CAPTCHA terasa seperti ujian. Tapi jutaan klik seperti itu juga menjadi data berlabel untuk melatih AI pengenal gambar. Tes buktikan-kamu-manusia sejak awal 2000-an itu ternyata mengajar mesin sambil menyaring bot. Jadi apa yang sebenarnya kamu kerjakan saat mengeklik?",
 ("excode", "drone-terbang-propeller"): "Drone tidak punya sayap dan tidak mengepak — ia miring untuk terbang. Keempat propellernya diperdagangkan kecepatannya: 2 depan diputar lebih cepat, 2 belakang dilambatkan, sementara komputer imbangnya membetulkan guncangan ribuan kali per detik. Bagaimana miring bisa menjadi kemudi?",
 ("excode", "firewall-penjaga-gerbang"): "Setiap paket data yang mau masuk jaringamu diperiksa penjaga gerbang bernama firewall. Aturannya kejam tapi aman: mulai dari menolak semua, baru membuka yang perlu — misalnya port 443 untuk HTTPS. Kenapa yang ditolak justru yang menyelamatkanmu?",
 ("excode", "fyp-tiktok-algoritma"): "Dua detik. Itulah waktu jempolmu untuk memberi tahu TikTok: bukan ini. Menonton sampai selesai, membagikan, melewatkan dalam 2 detik — semua sinyal kecil itu dibaca sistem dan disusun menjadi For You Page-mu. Seberapa cepat ia mengenalimu dari belasan interaksi pertama?",
 ("excode", "kamera-sensor-cmos"): "Kamera ponselmu tidak melihat gambar — ia menghitung foton. Jutaan sumur kecil di sensor CMOS mengubah cahaya menjadi tegangan, lalu angka. Warna dipilah filter Bayer: hanya 1 warna per piksel, sisanya ditebak algoritma. Jadi foto yang kamu lihat itu hitungan, atau tebakan?",
 ("korex", "tembok-besar-tiongkok"): "Satu-satunya bangunan yang terlihat dari Bulan? Astronot pertama yang pergi ke sana membantahnya: dari orbit pun Tembok Besar nyaris tak terlihat mata telanjang. Yang nyata justru lebih gila — total semua temboknya 21.196 kilometer, setengah keliling Bumi. Jadi mana yang benar-benar luar biasa?",
 ("excode", "blockchain-buku-besar"): "Bayangkan buku yang halamannya tidak bisa dirobek, dan semua orang memegang salinannya. Mengubah satu baris butuh kesepakatan bersama — halaman baru dijahit ke yang lama dengan sidik jari digitalnya. Itulah blockchain Nakamoto 2008. Bisakah satu orang mengubah masa lalu sendirian?",
 ("excode", "deepfake-deteksi-muka"): "Wajah seseorang bisa dipinjam mesin: ekspresi ditukar, bibir digerakkan mengucapkan kata lain, potret diam dihidupkan. Istilah deepfake lahir di forum internet pada 2017 — sejak itu deteksi palsu menjadi perlombaan tanpa garis akhir. Bisakah matamu masih membedakan yang asli?",
 ("excode", "docker-container-kapal"): "Di komputerku bisa jalan — kalimat yang menghantui pengembang puluhan tahun. Docker membungkus aplikasi beserta library dan pengaturannya ke dalam 1 peti standar yang sama di laptop, server, dan cloud, sejak 2013. Apa yang berubah dari cara kita mengemas aplikasi?",
 ("excode", "ssd-vs-hdd-putar"): "Piringan logam ini berputar 7.200 kali per menit, dibaca lengan mekanik yang menari di atasnya. SSD membuang semua itu: chip flash tanpa suara, tanpa gerak, sekian kali lebih cepat. Lalu kenapa HDD masih dijual? Karena harga per terabyte-nya belum tertandingi.",
 ("excode", "starlink-orbit-rendah"): "Satelit internet lama mengorbit 36.000 kilometer — sinyalnya pulang-pergi terasa jedanya. Starlink menaruh satelitnya hanya 550 kilometer, di bawah pesawat komersial. Latensinya jatuh ke puluhan milidetik. Berapa jauh orbit bisa diturunkan sebelum langit terasa dekat?",
 ("excode", "tor-bawang-berlapis"): "Pesanmu melewati 3 relay Tor, dibungkus 3 lapis enkripsi seperti bawang. Setiap relay hanya mengupas satu lapis dan hanya tahu tetangganya langsung — tak satu pun tahu asal dan tujuan sekaligus. Sejak 2004 untuk publik. Bisakah pesan punya perjalanan tanpa asal yang diketahui?",
 ("korex", "frisson-musik-merinding"): "Bulu kudukmu berdiri di bagian lagu yang tepat — sensasi singkat itu namanya frisson. Pencitraan otak 2011 menunjukkan dopamin melonjak di sirkuit penghargaanmu saat itu. Sekitar 50–70% manusia pernah merasakannya. Kenapa lagu yang sama membuat separuh orang lain tetap tenang?",
 ("korex", "langit-biru-rayleigh"): "Langit biru bukan pantulan laut. Cahaya Matahari yang putih dilempar molekul udara kecil ke segala arah — biru dihamburkan sekitar 5 kali lebih kuat daripada merah. Fenomena itu bernama hamburan Rayleigh. Lalu kenapa senja justru merah?",
}
for k, v in NEW_HOOKS.items():
    assert len(v) < 300 and "?" in v and any(c.isdigit() for c in v), (k, len(v))

def load(p): return json.loads(Path(p).read_text(encoding="utf-8"))
def save(p, o): Path(p).write_text(json.dumps(o, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def caption_chunks(lines):
    from chunking import caption_chunks as _caption_chunks
    return _caption_chunks(lines)

def frames_est(lines):
    words = len(" ".join(lines or []).split())
    return round(max(6.0, words / 3.4 + 0.9) * 30)

for (ch, slug), new_hook in NEW_HOOKS.items():
    base = ROOT / "src/content" / ch / slug / "lib"
    manifest = load(base / "manifest.json")
    old_hook = manifest["hook"]
    if old_hook == new_hook:
        print(f"{ch}/{slug}: sudah baru, dilewati"); continue
    manifest["hook"] = new_hook
    save(base / "manifest.json", manifest)
    chapters = load(base / "chapters.json")
    chapters["hook"] = new_hook
    if "hookHeadline" in chapters:
        chapters["hookHeadline"] = new_hook.split(".")[0][:70]
    save(base / "chapters.json", chapters)
    # narasi: bangun ulang prolog + geser startFrame bab sesudahnya
    narasi = load(base / "manifest-narasi.json")
    prolog = narasi["chapters"][0]
    assert prolog["id"] == "prolog", slug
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
    # visual: durasi prolog + geser startFrame bab sesudahnya
    visual = load(base / "manifest-visual.json")
    vpro = visual["chapters"][0]
    assert vpro["id"] == "prolog", slug
    vpro["durationFrames"] = new_dur
    for c in visual["chapters"][1:]:
        c["startFrame"] = c.get("startFrame", 0) + delta
    save(base / "manifest-visual.json", visual)
    # story.md: ganti teks hook lama persis bila ditemukan
    story_p = base / "story.md"
    if story_p.exists():
        txt = story_p.read_text(encoding="utf-8")
        if old_hook in txt:
            story_p.write_text(txt.replace(old_hook, new_hook), encoding="utf-8")
            print(f"{ch}/{slug}: hook ditulis ulang ({len(old_hook)} -> {len(new_hook)} char, delta frame {delta}) + story.md")
        else:
            print(f"{ch}/{slug}: hook ditulis ulang ({len(old_hook)} -> {len(new_hook)} char, delta frame {delta}); story.md tidak memuat hook persis (dilewati)")
    else:
        print(f"{ch}/{slug}: hook ditulis ulang ({len(old_hook)} -> {len(new_hook)} char, delta frame {delta})")
print("SELESAI fix_hooks")
