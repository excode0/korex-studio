# RAFAEL ALUN — TAS MEWAH YANG MEMBUKA BRANKAS
**Vertikal 9:16 | Durasi VO aktual ±109 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Penganiayaan Mario Dandy Satriyo terhadap David Ozora (Feb 2023) menyeret ayahnya, Rafael Alun Trisambodo (pejabat Ditjen Pajak), ke sorotan. KPK mengusut gratifikasi Rp 47 miliar lebih & pencucian uang; Rafael divonis 14 tahun pada Januari 2024, dikuatkan di kasasi. Mario Dandy divonis 12 tahun dalam perkara penganiayaan terpisah. Kasus ini memicu reformasi gaya hidup ASN & transparansi LHKPN.

Rafael Alun Trisambodo divonis 14 tahun (PN Tipikor 2024) atas gratifikasi & TPPU; banding/kasasi menguatkan. Kasus bermula dari penganiayaan putranya; LHKPN & gaya hidup keluarganya kemudian diaudit KPK hingga harta puluhan miliar disita.

Peringatan konten: Korupsi & penganiayaan (kasus anak terpisah).

Pertanyaan sentral yang dijawab narasi: David Ozora koma. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/rafael-alun-gratifikasi/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Rafael Alun Trisambodo** (tokoh · TERPIDANA · 14 TAHUN) — Pejabat Ditjen Pajak; divonis gratifikasi & TPPU. · foto: ada
- **Mario Dandy Satriyo** (tokoh · TERPIDANA PENGANIAYAAN · 12 TAHUN) — Putra Rafael; divonis penganiayaan berat David Ozora. · foto: belum tersedia (placeholder berlabel)
- **Ernie Meike Torundek** (tokoh · TERDAKWA TPPU (ISTERI)) — Isteri Rafael yang diadili dalam perkara pencucian uang terkait. · foto: belum tersedia (placeholder berlabel)
- **Jakarta Selatan** (tempat) — Lokasi penganiayaan David Ozora, 20 Februari 2023. · foto: belum tersedia (placeholder berlabel)
- **Pengadilan Tipikor Jakarta** (tempat) — Tempat vonis Rafael Alun (2024). · foto: belum tersedia (placeholder berlabel)
- **LHKPN & aset keluarga** (bukti) — Harta puluhan miliar yang tak sebanding gaji pejabat pajak. · foto: ada
- **Rubicon & Harley keluarga** (bukti) — Kendaraan mewah yang memicu amarah publik & audit KPK. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:09

**Narasi VO**

Putranya menganiaya David Ozora hingga koma. Seminggu kemudian, seluruh Indonesia melihat isi garasi seorang pejabat pajak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Rafael Alun Trisambodo) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: soft impact.

### 02. BAB · PENGANIAYAAN — 20 Februari 2023 — 00:09–00:24

**Narasi VO**

20 Februari 2023, David Ozora dianiaya Mario Dandy hingga koma berbulan-bulan. Video penganiayaan menyebar dan kemarahan nasional meledak. Publik bertanya: siapa ayahnya? Jawabannya mengejutkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: David Ozora koma.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 03. BAB · GARASI ITU — 22 Februari 2023 — 00:24–00:39

**Narasi VO**

Nama Rafael Alun, pejabat Ditjen Pajak, muncul. LHKPN-nya menjadi sorotan. Foto Rubicon & Harley milik keluarga beredar — publik menghitung sendiri. KPK membuka penyelidikan gratifikasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pejabat pajak ternyata sultan?
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 04. BAB · DITAHAN — 2023 — 00:39–00:52

**Narasi VO**

KPK menetapkan Rafael tersangka gratifikasi & pencucian uang. Puluhan miliar aset & rekening disita penyidik. Ia dicopot dari jabatannya di Ditjen Pajak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Rafael jadi tersangka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 05. BAB · 14 TAHUN — Januari 2024 — 00:52–01:03

**Narasi VO**

PN Tipikor memvonis Rafael 14 tahun penjara. Mario Dandy divonis 12 tahun atas penganiayaan David. Kasasi menguatkan putusan ayah itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis Rafael.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 06. BAB · REFORMASI — 2023 – 2025 — 01:03–01:15

**Narasi VO**

Presiden memerintahkan reformasi gaya hidup pejabat. LHKPN & harta penyelenggara negara diaudit massal. Nama Rafael jadi kata sandi sinisme publik soal pejabat kaya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: ASN diawasi ulang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:15–01:30

**Narasi VO**

Rafael Alun divonis 14 tahun atas gratifikasi dan pencucian uang (2024). Mario Dandy divonis 12 tahun atas penganiayaan berat terhadap David Ozora. Kedua vonis dikuatkan di tingkat banding/kasasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:30–01:48

**Narasi VO**

David Ozora menjalani rehabilitasi panjang dan berangsur pulih, menurut keterangan keluarga & kuasa hukum. KPK menyita aset Rafael senilai puluhan miliar untuk negara. Kasus ini menjadi preseden: gaya hidup keluarga pejabat adalah bukti audit publik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/rafael-alun-gratifikasi/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: David pulih. Sistem berubah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil, LHKPN & vonis 14 tahun. Wikipedia — Kronologi penganiayaan & vonis Mario Dandy. Kompas — Vonis 14 tahun Rafael Alun — PN Tipikor.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil, LHKPN & vonis 14 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://id.wikipedia.org/wiki/Rafael_Alun_Trisambodo
- **Wikipedia** — Kronologi penganiayaan & vonis Mario Dandy (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Penganiayaan%20David%20Ozora
- **Kompas** — Vonis 14 tahun Rafael Alun — PN Tipikor (berita) · Januari 2024
  https://www.kompas.com/
- **KPK** — Pengusutan gratifikasi oleh KPK (resmi) · penyidikan gratifikasi & TPPU
  https://www.kpk.go.id/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 4 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py rafael-alun-gratifikasi` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/rafael-alun-gratifikasi/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±86 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±11 dtk — BAB · PENGANIAYAAN — David Ozora koma.
- ±11 dtk — BAB · GARASI ITU — Pejabat pajak ternyata sultan?
- ±10 dtk — BAB · DITAHAN — Rafael jadi tersangka.
- ±9 dtk — BAB · 14 TAHUN — Vonis Rafael.
- ±10 dtk — BAB · REFORMASI — ASN diawasi ulang.
- ±12 dtk — VONIS/JAWABAN — Ayah 14 tahun. Anak 12.
- ±16 dtk — SESUDAHNYA — David pulih. Sistem berubah.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Putranya menganiaya David Ozora hingga koma. / Seminggu kemudian, seluruh Indonesia melihat isi garasi seorang pejabat pajak.

**BAB · PENGANIAYAAN — David Ozora koma.**

20 Februari 2023, David Ozora dianiaya Mario Dandy hingga koma berbulan-bulan. //
Video penganiayaan menyebar dan kemarahan nasional meledak. //
Publik bertanya: siapa ayahnya? / Jawabannya mengejutkan.

**BAB · GARASI ITU — Pejabat pajak ternyata sultan?**

Nama Rafael Alun, pejabat Ditjen Pajak, muncul. / LHKPN-nya menjadi sorotan. //
Foto Rubicon & Harley milik keluarga beredar — publik menghitung sendiri. //
KPK membuka penyelidikan gratifikasi.

**BAB · DITAHAN — Rafael jadi tersangka.**

KPK menetapkan Rafael tersangka gratifikasi & pencucian uang. //
Puluhan miliar aset & rekening disita penyidik. //
Ia dicopot dari jabatannya di Ditjen Pajak.

**BAB · 14 TAHUN — Vonis Rafael.**

PN Tipikor memvonis Rafael 14 tahun penjara. //
Mario Dandy divonis 12 tahun atas penganiayaan David. //
Kasasi menguatkan putusan ayah itu.

**BAB · REFORMASI — ASN diawasi ulang.**

Presiden memerintahkan reformasi gaya hidup pejabat. //
LHKPN & harta penyelenggara negara diaudit massal. //
Nama Rafael jadi kata sandi sinisme publik soal pejabat kaya.

**VONIS/JAWABAN — Ayah 14 tahun. Anak 12.**

Rafael Alun divonis 14 tahun atas gratifikasi dan pencucian uang (2024). //
Mario Dandy divonis 12 tahun atas penganiayaan berat terhadap David Ozora. //
Kedua vonis dikuatkan di tingkat banding/kasasi.

**SESUDAHNYA — David pulih. Sistem berubah.**

David Ozora menjalani rehabilitasi panjang dan berangsur pulih, menurut keterangan keluarga & kuasa hukum. //
KPK menyita aset Rafael senilai puluhan miliar untuk negara. //
Kasus ini menjadi preseden: gaya hidup keluarga pejabat adalah bukti audit publik.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Rafael Alun Trisambodo
- Mario Dandy Satriyo
- Ernie Meike Torundek
- Jakarta Selatan
- Pengadilan Tipikor Jakarta
- LHKPN & aset keluarga
- Rubicon & Harley keluarga
- KPK
- LHKPN
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
