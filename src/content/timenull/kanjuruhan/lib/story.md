# KANJURUHAN — 135 NYAWA DI PINTU YANG TERKUNCI
**Vertikal 9:16 | Durasi VO aktual ±136 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

1 Oktober 2022, setelah Arema FC kalah 2–3 dari Persebaya, suporter turun ke lapangan Stadion Kanjuruhan, Malang. Polisi menembakkan gas air mata ke tribun — prosedur FIFA melarang penggunaan gas air mata untuk pengendalian massa di stadion. 135 orang tewas (sebagian besar terinjak & sesak di gerbang). Ketua Panpel Abdul Haris divonis 1 tahun 6 bulan; tiga polisi yang disidang dibebaskan majelis. TGIPF menyebut kegagalan semua pihak.

Panpel Abdul Haris divonis 1 tahun 6 bulan; tiga anggota polisi (termasuk Danki Brimob AKP Hasdarmawan) divonis bebas/berbeda pada sidang 2023 — sebagian dinyatakan bebas oleh majelis. Vonis menjadi kontroversi publik. Investigasi TGIPF menyatakan kelalaian berlapis aparat & panpel. Jumlah korban resmi akhir: 135 jiwa (termasuk 2 polisi), menurut pemerintah & TGIPF.

Peringatan konten: Kematian massal penonton. Tanpa visual kepanikan grafis.

Pertanyaan sentral yang dijawab narasi: Arema kalah di kandang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/kanjuruhan/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Abdul Haris** (tokoh · TERPIDANA · KETUA PANPEL) — Divonis 1 tahun 6 bulan atas kelalaian penyelenggaraan. · foto: belum tersedia (placeholder berlabel)
- **AKP Hasdarmawan dkk.** (tokoh · TERDAKWA POLISI · DIBEBASKAN) — Tiga anggota kepolisian yang disidang lalu dinyatakan bebas oleh majelis. · foto: belum tersedia (placeholder berlabel)
- **135 korban** (tokoh · KORBAN · PENONTON & APARAT) — Korban resmi terakhir menurut pemerintah/TGIPF, termasuk 2 polisi. · foto: ada
- **Stadion Kanjuruhan, Malang** (tempat) — Tempat derby Arema–Persebaya & tragedi 1 Oktober 2022. · foto: ada
- **Pengadilan Negeri Surabaya** (tempat) — Tempat sidang panpel & polisi (2023). · foto: ada
- **Putusan TGIPF** (bukti) — Tim Gabungan Investigasi menyimpulkan kelalaian berlapis (Okt 2022). · foto: ada
- **Larangan FIFA soal gas air mata** (bukti) — Regulasi FIFA melarang gas air mata di stadion — pedoman TGIPF. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Usai derby Arema–Persebaya, gas air mata ditembakkan ke tribun penuh. 135 orang tidak pulang dari stadion.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Stadion Kanjuruhan, Malang) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: soft impact.

### 02. BAB · DERBY ITU — 1 Oktober 2022 — 00:08–00:25

**Narasi VO**

1 Oktober 2022. Arema FC kalah 2–3 dari Persebaya di Kanjuruhan — kekalahan kandang yang menyakitkan. Suporter Aremania turun ke lapangan, sebagian merusak pagar. Aparat menembakkan gas air mata ke arah tribun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Arema kalah di kandang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 03. BAB · PAGINYA — 2 Oktober 2022 — 00:25–00:40

**Narasi VO**

Pagi harinya, rumah sakit penuh keluarga yang mencari kerabat mereka. Pemerintah mengumumkan daftar korban — angka resmi akhir mencapai 135 jiwa. Indonesia terdiam: tragedi olahraga terburuk abad ini di Asia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 135 tidak pulang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 04. BAB · TGIPF — 14 Oktober 2022 — 00:40–00:58

**Narasi VO**

Tim Gabungan Investigasi bentukan pemerintah merilis laporan: kelalaian berlapis panpel, keamanan, dan aparat. Fakta kunci: FIFA melarang gas air mata untuk pengendalian penonton di stadion. Rekomendasi: usut pidana pejabat pertandingan & keamanan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Semua lalai.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 05. BAB · SIDANG — Januari 2023 — 00:58–01:10

**Narasi VO**

Sidang dimulai di PN Surabaya. Ketua Panpel Abdul Haris kini terdakwa. Jaksa menuntut hukuman lebih berat atas peran kelalaiannya. Publik menonton dengan amarah yang belum reda.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Panpel dihukum.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 06. BAB · VONIS — Maret 2023 — 01:10–01:26

**Narasi VO**

Abdul Haris divonis 1 tahun 6 bulan penjara. Tiga polisi terdakwa dinyatakan bebas oleh majelis — putusan yang memicu gelombang kritik. Vonis ini menjadi salah satu yang paling diperdebatkan dalam hukum olahraga Indonesia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 1,5 tahun & bebas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 07. BAB · STADION TERTUTUP — 2023 – kini — 01:26–01:40

**Narasi VO**

Stadion ditutup lama untuk renovasi keamanan sesuai standar FIFA/PT LIB. Keluarga korban mendesak keadilan penuh dan reformasi sepak bola nasional. 135 nama dibaca tiap peringatan 1 Oktober.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kanjuruhan menunggu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:40–01:59

**Narasi VO**

Abdul Haris (Ketua Panpel) divonis 1 tahun 6 bulan penjara oleh PN Surabaya (2023). Tiga anggota kepolisian terdakwa dinyatakan bebas oleh majelis dalam sidang terpisah. TGIPF sebelumnya menyimpulkan tragedi ini akibat kelalaian berlapis semua pihak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 01:59–02:15

**Narasi VO**

Reformasi keamanan stadion Indonesia diperketat; Kanjuruhan direnovasi bertahap. Keluarga korban terus menuntut tanggung jawab pejabat pertandingan yang lebih tinggi. Setiap derby besar di Indonesia kini dihitung dengan pelajaran 1 Oktober 2022.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kanjuruhan/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Yang tidak pulang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi, korban 135 & proses hukum. Kementerian Koordinator PMK — Laporan TGIPF tragedi Kanjuruhan. Kompas — Vonis Abdul Haris 1 tahun 6 bulan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi, korban 135 & proses hukum (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Kanjuruhan_Stadium_disaster
- **Kementerian Koordinator PMK** — Laporan TGIPF tragedi Kanjuruhan (resmi) · kelalaian berlapis (2022)
  https://www.kemenkopmk.go.id/
- **Kompas** — Vonis Abdul Haris 1 tahun 6 bulan (berita) · PN Surabaya 2023
  https://www.kompas.com/
- **Detik Jatim** — Kebebasan tiga polisi terdakwa (berita) · putusan majelis 2023
  https://www.detik.com/jatim

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py kanjuruhan` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/kanjuruhan/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±117 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±14 dtk — BAB · DERBY ITU — Arema kalah di kandang.
- ±13 dtk — BAB · PAGINYA — 135 tidak pulang.
- ±14 dtk — BAB · TGIPF — Semua lalai.
- ±12 dtk — BAB · SIDANG — Panpel dihukum.
- ±15 dtk — BAB · VONIS — 1,5 tahun & bebas.
- ±12 dtk — BAB · STADION TERTUTUP — Kanjuruhan menunggu.
- ±16 dtk — VONIS/JAWABAN — Panpel dihukum. Polisi bebas.
- ±14 dtk — SESUDAHNYA — Yang tidak pulang.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Usai derby Arema–Persebaya, gas air mata ditembakkan ke tribun penuh. / 135 orang tidak pulang dari stadion.

**BAB · DERBY ITU — Arema kalah di kandang.**

1 Oktober 2022. / Arema FC kalah 2–3 dari Persebaya di Kanjuruhan — kekalahan kandang yang menyakitkan. //
Suporter Aremania turun ke lapangan, sebagian merusak pagar. //
Aparat menembakkan gas air mata ke arah tribun.

**BAB · PAGINYA — 135 tidak pulang.**

Pagi harinya, rumah sakit penuh keluarga yang mencari kerabat mereka. //
Pemerintah mengumumkan daftar korban — angka resmi akhir mencapai 135 jiwa. //
Indonesia terdiam: tragedi olahraga terburuk abad ini di Asia.

**BAB · TGIPF — Semua lalai.**

Tim Gabungan Investigasi bentukan pemerintah merilis laporan: kelalaian berlapis panpel, keamanan, dan aparat. //
Fakta kunci: FIFA melarang gas air mata untuk pengendalian penonton di stadion. //
Rekomendasi: usut pidana pejabat pertandingan & keamanan.

**BAB · SIDANG — Panpel dihukum.**

Sidang dimulai di PN Surabaya. / Ketua Panpel Abdul Haris kini terdakwa. //
Jaksa menuntut hukuman lebih berat atas peran kelalaiannya. //
Publik menonton dengan amarah yang belum reda.

**BAB · VONIS — 1,5 tahun & bebas.**

Abdul Haris divonis 1 tahun 6 bulan penjara. //
Tiga polisi terdakwa dinyatakan bebas oleh majelis — putusan yang memicu gelombang kritik. //
Vonis ini menjadi salah satu yang paling diperdebatkan dalam hukum olahraga Indonesia.

**BAB · STADION TERTUTUP — Kanjuruhan menunggu.**

Stadion ditutup lama untuk renovasi keamanan sesuai standar FIFA/PT LIB. //
Keluarga korban mendesak keadilan penuh dan reformasi sepak bola nasional. //
135 nama dibaca tiap peringatan 1 Oktober.

**VONIS/JAWABAN — Panpel dihukum. Polisi bebas.**

Abdul Haris (Ketua Panpel) divonis 1 tahun 6 bulan penjara oleh PN Surabaya (2023). //
Tiga anggota kepolisian terdakwa dinyatakan bebas oleh majelis dalam sidang terpisah. //
TGIPF sebelumnya menyimpulkan tragedi ini akibat kelalaian berlapis semua pihak.

**SESUDAHNYA — Yang tidak pulang.**

Reformasi keamanan stadion Indonesia diperketat; Kanjuruhan direnovasi bertahap. //
Keluarga korban terus menuntut tanggung jawab pejabat pertandingan yang lebih tinggi. //
Setiap derby besar di Indonesia kini dihitung dengan pelajaran 1 Oktober 2022.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Abdul Haris
- AKP Hasdarmawan dkk.
- 135 korban
- Stadion Kanjuruhan, Malang
- Pengadilan Negeri Surabaya
- Putusan TGIPF
- Larangan FIFA soal gas air mata
- FC
- FIFA
- LIB
- PN
- PT
- TGIPF
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
