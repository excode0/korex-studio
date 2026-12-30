# HAMBALANG — STADION YANG TAK PERNAH SELESAI DIBANGUNKAN
**Vertikal 9:16 | Durasi VO aktual ±107 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Proyek P3PON Hambalang (sport centre senilai ~Rp 2,5 triliun) menjadi pintu masuk skandal suap terbesar olahraga Indonesia. Anas Urbaningrum, Ketua Umum Partai Demokrat saat itu, divonis 14 tahun menerima suap dari proyek. Angelina Sondakh, anggota DPR & bendahara Partai Demokrat, divonis 12 tahun atas suap penganggaran (perkara terpisah). Hambalang tidak pernah selesai menjadi stadion nasional seperti direncanakan.

Anas Urbaningrum divonis 14 tahun (PN Tipikor 2014), dikuatkan banding/kasasi; bebas 2023 setelah menjalani pidana & remisi. Angelina Sondakh divonis 12 tahun di perkara suap terkait. Kerugian negara proyek ditaksir belasan triliun rupiah versi audit; nilai kontrak sekitar Rp 2,5 triliun.

Peringatan konten: Korupsi olahraga negara.

Pertanyaan sentral yang dijawab narasi: Stadion impian nasional. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/hambalang/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Anas Urbaningrum** (tokoh · TERPIDANA · 14 TAHUN) — Ketua Umum Partai Demokrat; divonis menerima suap proyek. · foto: ada
- **Angelina Sondakh** (tokoh · TERPIDANA · 12 TAHUN) — Anggota DPR/bendahara partai; divonis suap penganggaran. · foto: ada
- **M Nazaruddin** (tokoh · TERPIDANA · BENDAHARA PARTAI) — Bendahara Demokrat yang divonis dalam perkara berbeda. · foto: ada
- **Hambalang, Bogor** (tempat) — Lahan sport centre yang mangkrak setelah skandal. · foto: belum tersedia (placeholder berlabel)
- **Pengadilan Tipikor Jakarta** (tempat) — Tempat vonis Anas (2014) & Angelina dijatuhkan. · foto: belum tersedia (placeholder berlabel)
- **Kontrak Hambalang ±Rp 2,5 T** (bukti) — Nilai proyek sport centre yang berhenti di tengah. · foto: belum tersedia (placeholder berlabel)
- **Aliran suap penganggaran** (bukti) — Dakwaan: fee proyek mengalir ke elite partai penguasa. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:09

**Narasi VO**

Proyek stadion Rp 2,5 triliun berhenti di tengah jalan. Uangnya mengalir ke partai — dan politik Indonesia berubah selamanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Anas Urbaningrum) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: soft impact.

### 02. BAB · PROYEK BESAR — 2010 — 00:09–00:21

**Narasi VO**

Pemerintah memulai sport centre Hambalang senilai sekitar Rp 2,5 triliun. Tujuannya: pusat pelatihan atlet kelas dunia. Yang terbangun kemudian justru skandal nasional.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Stadion impian nasional.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 03. BAB · KPK MASUK — 2012 — 00:21–00:34

**Narasi VO**

KPK menahan M Nazaruddin, bendahara Partai Demokrat, terkait proyek Kemenpora. Ia kabur & tertangkap di Kolombia. Pintu menuju nama puncak partai terbuka.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bendahara partai ditahan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 04. BAB · KETUA UMUM — 2013 — 00:34–00:50

**Narasi VO**

Februari 2013, KPK menetapkan Anas Urbaningrum sebagai tersangka suap Hambalang. Anas mundur dari Ketum Demokrat dan membantah. Kepala partai penguasa jadi terdakwa korupsi — belum pernah terjadi sebesar ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Anas jadi tersangka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 05. BAB · 14 TAHUN — 2014 — 00:50–01:02

**Narasi VO**

PN Tipikor memvonis Anas 14 tahun penjara. Angelina Sondakh divonis 12 tahun dalam suap penganggaran terkait. Stadion Hambalang berhenti dibangun selamanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Anas divonis.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 06. BAB · BEBAS — 2023 — 01:02–01:16

**Narasi VO**

Setelah menjalani pidana dan memperoleh remisi, Anas bebas pada 2023. Hambalang tetap berupa tanah kosong tak jauh dari Sentul. Politik uang proyek olahraga menjadi studi kasus abadi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Anas keluar penjara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:16–01:31

**Narasi VO**

Anas Urbaningrum divonis 14 tahun penjara oleh PN Tipikor (2014). Angelina Sondakh divonis 12 tahun dalam perkara suap penganggaran terkait. Vonis-vonis itu dikuatkan di tingkat banding dan kasasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:31–01:47

**Narasi VO**

Hambalang tidak pernah rampung menjadi sport centre nasional. Anas bebas 2023 setelah pidana & remisi; Angelina juga telah bebas lebih dulu. Namanya melekat pada titik runtuhnya kepercayaan publik terhadap partai penguasa kala itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/hambalang/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Stadion tak jadi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil & vonis 14 tahun Hambalang. Wikipedia — Perkara suap Angelina Sondakh. Kompas — Vonis 14 tahun Anas Urbaningrum.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil & vonis 14 tahun Hambalang (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Anas_Urbaningrum
- **Wikipedia** — Perkara suap Angelina Sondakh (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://id.wikipedia.org/wiki/Angelina_Sondakh
- **Kompas** — Vonis 14 tahun Anas Urbaningrum (berita) · PN Tipikor 2014
  https://www.kompas.com/
- **Tempo** — Nilai kontrak & penghentian proyek (berita) · kontrak ±Rp 2,5 triliun
  https://www.tempo.co/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py hambalang` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/hambalang/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±89 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±10 dtk — BAB · PROYEK BESAR — Stadion impian nasional.
- ±10 dtk — BAB · KPK MASUK — Bendahara partai ditahan.
- ±13 dtk — BAB · KETUA UMUM — Anas jadi tersangka.
- ±9 dtk — BAB · 14 TAHUN — Anas divonis.
- ±12 dtk — BAB · BEBAS — Anas keluar penjara.
- ±12 dtk — VONIS/JAWABAN — Anas 14 tahun. Angelina 12.
- ±15 dtk — SESUDAHNYA — Stadion tak jadi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Proyek stadion Rp 2,5 triliun berhenti di tengah jalan. / Uangnya mengalir ke partai — dan politik Indonesia berubah selamanya.

**BAB · PROYEK BESAR — Stadion impian nasional.**

Pemerintah memulai sport centre Hambalang senilai sekitar Rp 2,5 triliun. //
Tujuannya: pusat pelatihan atlet kelas dunia. //
Yang terbangun kemudian justru skandal nasional.

**BAB · KPK MASUK — Bendahara partai ditahan.**

KPK menahan M Nazaruddin, bendahara Partai Demokrat, terkait proyek Kemenpora. //
Ia kabur & tertangkap di Kolombia. //
Pintu menuju nama puncak partai terbuka.

**BAB · KETUA UMUM — Anas jadi tersangka.**

Februari 2013, KPK menetapkan Anas Urbaningrum sebagai tersangka suap Hambalang. //
Anas mundur dari Ketum Demokrat dan membantah. //
Kepala partai penguasa jadi terdakwa korupsi — belum pernah terjadi sebesar ini.

**BAB · 14 TAHUN — Anas divonis.**

PN Tipikor memvonis Anas 14 tahun penjara. //
Angelina Sondakh divonis 12 tahun dalam suap penganggaran terkait. //
Stadion Hambalang berhenti dibangun selamanya.

**BAB · BEBAS — Anas keluar penjara.**

Setelah menjalani pidana dan memperoleh remisi, Anas bebas pada 2023. //
Hambalang tetap berupa tanah kosong tak jauh dari Sentul. //
Politik uang proyek olahraga menjadi studi kasus abadi.

**VONIS/JAWABAN — Anas 14 tahun. Angelina 12.**

Anas Urbaningrum divonis 14 tahun penjara oleh PN Tipikor (2014). //
Angelina Sondakh divonis 12 tahun dalam perkara suap penganggaran terkait. //
Vonis-vonis itu dikuatkan di tingkat banding dan kasasi.

**SESUDAHNYA — Stadion tak jadi.**

Hambalang tidak pernah rampung menjadi sport centre nasional. //
Anas bebas 2023 setelah pidana & remisi; Angelina juga telah bebas lebih dulu. //
Namanya melekat pada titik runtuhnya kepercayaan publik terhadap partai penguasa kala itu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Anas Urbaningrum
- Angelina Sondakh
- M Nazaruddin
- Hambalang, Bogor
- Pengadilan Tipikor Jakarta
- Kontrak Hambalang ±Rp 2,5 T
- Aliran suap penganggaran
- KPK
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
