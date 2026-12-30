# KM 50 — ENAM YANG MATI DI JALAN TOL
**Vertikal 9:16 | Durasi VO aktual ±122 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Dini hari 7 Desember 2020, rombongan pengawal Habib Rizieq Shihab — enam anggota Laskar FPI — tewas ditembak polisi di KM 50 Tol Jakarta–Cikampek. Polisi menyebut penyerangan terhadap anggota yang sedang bertugas menyamar. Komnas HAM menemukan pelanggaran HAM (penembakan tanpa mengikuti prosedur), meski laporan finalnya diperdebatkan soal kesimpulan. Dua polisi divonis di pengadilan. Habib Rizieq kemudian dipenjara dalam perkara terpisah.

Dua anggota Polda Metro Jaya (Briptu Fikri Ramadhan & Ipda Yusmin Ohorella) divonis 2 tahun oleh PN Jakarta Selatan (2022) — lebih ringan dari tuntutan jaksa. Komnas HAM menyatakan terdapat pelanggaran HAM pada peristiwa itu, meski kesimpulan laporan finalnya diperdebatkan publik.

Peringatan konten: Penembakan mematikan & kerusuhan lanjutan. Tanpa audio/video penembakan.

Pertanyaan sentral yang dijawab narasi: Enam mobil berhenti. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/km50-laskar-fpi/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Enam anggota Laskar FPI** (tokoh · KORBAN · TEWAS DI KM 50) — Pengawal Habib Rizieq yang tewas 7 Des 2020. · foto: belum tersedia (placeholder berlabel)
- **Briptu Fikri Ramadhan** (tokoh · TERDADWA → TERPIDANA) — Anggota Polda Metro Jaya yang menembak pada peristiwa itu. · foto: belum tersedia (placeholder berlabel)
- **Ipda Yusmin Ohorella** (tokoh · TERPIDANA) — Anggota kepolisian yang turut diadili terkait penembakan KM 50. · foto: belum tersedia (placeholder berlabel)
- **Habib Rizieq Shihab** (tokoh · PEMIMPIN FPI · TERPIDANA TERPISAH) — Dipenjara dalam perkara tes swab (2021) terpisah dari KM 50. · foto: ada
- **KM 50 Tol Jakarta–Cikampek** (tempat) — Lokasi penembakan dini hari, 7 Desember 2020. · foto: ada
- **Pengadilan Negeri Jakarta Selatan** (tempat) — Tempat sidang terdakwa penembakan KM 50. · foto: belum tersedia (placeholder berlabel)
- **Temuan Komnas HAM** (bukti) — Menilai penembakan melanggar prosedur & HAM (2021). · foto: belum tersedia (placeholder berlabel)
- **Putusan PN Jaksel** (bukti) — Vonis 2 tahun untuk dua terdakwa polisi (2022). · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Di KM 50 jalan tol, enam anggota Laskar FPI tewas ditembak polisi. Negara menyebut bela diri. Keluarga menyebut pembantaian terencana.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (KM 50 Tol Jakarta–Cikampek) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · KM 50 — 7 Desember 2020 · 01.00 — 00:10–00:26

**Narasi VO**

7 Desember 2020 dini hari. Rombongan pengawal Habib Rizieq dicegat di KM 50 tol Jakarta–Cikampek. Menurut polisi, anggota yang menyamar diserang lebih dulu dan membela diri. Enam anggota Laskar FPI tewas di tempat.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Enam mobil berhenti.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · VERSI BERTABRAKAN — Desember 2020 — 00:26–00:40

**Narasi VO**

Polisi: penyerangan terhadap petugas. Keluarga: eksekusi tanpa perlawanan tanding yang seimbang. Media dan Komnas HAM turun ke lokasi. Jawaban resmi dituntut transparan di depan publik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bela diri atau eksekusi?
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · KOMNAS HAM — Januari 2021 — 00:40–00:57

**Narasi VO**

Komnas HAM merilis temuan: terdapat pelanggaran HAM dalam penembakan di KM 50. Kesimpulan finalnya diperdebatkan — cukup untuk memanaskan politik nasional. Kasus dilanjutkan ke ranah pidana, bukan hanya laporan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pelanggaran HAM.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · VONIS 2 TAHUN — 2022 — 00:57–01:10

**Narasi VO**

Dua anggota Polda Metro Jaya diadili di PN Jakarta Selatan. Majelis memvonis keduanya 2 tahun penjara — jauh di bawah tuntutan. Keluarga korban menyebut vonis itu tidak sebanding enam nyawa.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua polisi dihukum ringan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · SESUDAHNYA — 2021 – kini — 01:10–01:26

**Narasi VO**

FPI dibubarkan pemerintah (2020) dan Habib Rizieq menjalani vonis terpisah atas perkara tes swab. Keluarga KM 50 terus meminta penyelidikan penuh dan keadilan. Perdebatan ‘siapa menembak pertama’ belum tertutup di publik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama-nama yang hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:26–01:45

**Narasi VO**

Dua anggota kepolisian divonis pidana penjara 2 tahun oleh PN Jakarta Selatan (2022). Komnas HAM sebelumnya menyatakan terdapat pelanggaran HAM pada peristiwa itu. Putusan pidana itu tidak menutup perdebatan publik soal narasi awal kejadian.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:45–02:02

**Narasi VO**

Keluarga keenam korban menolak narasi bela diri dan terus menuntut proses penuh. FPI resmi dibubarkan; Habib Rizieq menjalani hukuman dalam perkara terpisah. KM 50 menjadi penanda paling keras soal batas kekerasan aparat di Indonesia modern.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/km50-laskar-fpi/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Enam nama tidak pulang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi KM 50 menurut laporan & putusan. Komnas HAM — Temuan Komnas HAM atas peristiwa KM 50. Kompas — Vonis dua terdakwa polisi — PN Jakarta Selatan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi KM 50 menurut laporan & putusan (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Killings%20of%20Laskar%20FPI
- **Komnas HAM** — Temuan Komnas HAM atas peristiwa KM 50 (resmi) · pelanggaran HAM (2021)
  https://www.komnasham.go.id/
- **Kompas** — Vonis dua terdakwa polisi — PN Jakarta Selatan (berita) · 2 tahun (2022)
  https://www.kompas.com/
- **DW Indonesia** — Kapolda Metro Jaya soal penyerangan anggota di KM 50 (konpers 7 Des 2020, via DW) (resmi) · narasi bela diri petugas
  https://www.dw.com/id/beda-polisi-dan-fpi-soal-tewasnya-6-pengawal-rizieq-shihab/a-55859940

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 6 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py km50-laskar-fpi` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/km50-laskar-fpi/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±106 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±15 dtk — BAB · KM 50 — Enam mobil berhenti.
- ±11 dtk — BAB · VERSI BERTABRAKAN — Bela diri atau eksekusi?
- ±13 dtk — BAB · KOMNAS HAM — Pelanggaran HAM.
- ±13 dtk — BAB · VONIS 2 TAHUN — Dua polisi dihukum ringan.
- ±14 dtk — BAB · SESUDAHNYA — Nama-nama yang hidup.
- ±15 dtk — VONIS/JAWABAN — Dua polisi: 2 tahun.
- ±16 dtk — SESUDAHNYA — Enam nama tidak pulang.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di KM 50 jalan tol, enam anggota Laskar FPI tewas ditembak polisi. / Negara menyebut bela diri. / Keluarga menyebut pembantaian terencana.

**BAB · KM 50 — Enam mobil berhenti.**

7 Desember 2020 dini hari. / Rombongan pengawal Habib Rizieq dicegat di KM 50 tol Jakarta–Cikampek. //
Menurut polisi, anggota yang menyamar diserang lebih dulu dan membela diri. //
Enam anggota Laskar FPI tewas di tempat.

**BAB · VERSI BERTABRAKAN — Bela diri atau eksekusi?**

Polisi: penyerangan terhadap petugas. / Keluarga: eksekusi tanpa perlawanan tanding yang seimbang. //
Media dan Komnas HAM turun ke lokasi. //
Jawaban resmi dituntut transparan di depan publik.

**BAB · KOMNAS HAM — Pelanggaran HAM.**

Komnas HAM merilis temuan: terdapat pelanggaran HAM dalam penembakan di KM 50. //
Kesimpulan finalnya diperdebatkan — cukup untuk memanaskan politik nasional. //
Kasus dilanjutkan ke ranah pidana, bukan hanya laporan.

**BAB · VONIS 2 TAHUN — Dua polisi dihukum ringan.**

Dua anggota Polda Metro Jaya diadili di PN Jakarta Selatan. //
Majelis memvonis keduanya 2 tahun penjara — jauh di bawah tuntutan. //
Keluarga korban menyebut vonis itu tidak sebanding enam nyawa.

**BAB · SESUDAHNYA — Nama-nama yang hidup.**

FPI dibubarkan pemerintah (2020) dan Habib Rizieq menjalani vonis terpisah atas perkara tes swab. //
Keluarga KM 50 terus meminta penyelidikan penuh dan keadilan. //
Perdebatan ‘siapa menembak pertama’ belum tertutup di publik.

**VONIS/JAWABAN — Dua polisi: 2 tahun.**

Dua anggota kepolisian divonis pidana penjara 2 tahun oleh PN Jakarta Selatan (2022). //
Komnas HAM sebelumnya menyatakan terdapat pelanggaran HAM pada peristiwa itu. //
Putusan pidana itu tidak menutup perdebatan publik soal narasi awal kejadian.

**SESUDAHNYA — Enam nama tidak pulang.**

Keluarga keenam korban menolak narasi bela diri dan terus menuntut proses penuh. //
FPI resmi dibubarkan; Habib Rizieq menjalani hukuman dalam perkara terpisah. //
KM 50 menjadi penanda paling keras soal batas kekerasan aparat di Indonesia modern.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Enam anggota Laskar FPI
- Briptu Fikri Ramadhan
- Ipda Yusmin Ohorella
- Habib Rizieq Shihab
- KM 50 Tol Jakarta–Cikampek
- Pengadilan Negeri Jakarta Selatan
- Temuan Komnas HAM
- Putusan PN Jaksel
- FPI
- HAM
- KM
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
