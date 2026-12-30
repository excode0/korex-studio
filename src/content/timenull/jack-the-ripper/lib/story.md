# JACK THE RIPPER — WHITECHAPEL 1888 & MISTERI ABADI
**Vertikal 9:16 | Durasi VO aktual ±138 detik (voice senja) | Status: belum-terpecahkan**

## Ringkasan editorial

Antara 31 Agustus dan 9 November 1888, lima perempuan pekerja seks di Whitechapel, London — Mary Ann Nichols, Annie Chapman, Elizabeth Stride, Catherine Eddowes, dan Mary Jane Kelly — dibunuh dan dimutilasi. Polisi Metropolitan menyebut lima ‘kanonis’. Surat ‘Dear Boss’ (25 Sep 1888) menamai pelaku Jack the Ripper — kini diyakini hoax jurnalis. Ratusan tersangka telah dicurigai selama 137 tahun tanpa vonis siapa pun.

Lima korban kanonis (Mary Ann Nichols, Annie Chapman, Elizabeth Stride, Catherine Eddowes, Mary Jane Kelly) adalah daftar resmi polisi Metropolitan pada masa itu; korban keenam mungkin (Alice McKenzie) diperdebatkan. Identitas pelaku tidak pernah dibuktikan pengadilan. Ratusan tersangka dicurigai sepanjang 137 tahun; tidak satu pun vonis. Surat ‘Dear Boss’ diyakini jurnalis palsu menurut polisi modern.

Peringatan konten: Pembunuhan perempuan dengan mutilasi. Dinarasikan tanpa detail mutilasi.

Pertanyaan sentral yang dijawab narasi: Whitechapel berdarah. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/jack-the-ripper/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Lima korban kanonis** (tokoh · KORBAN RESMI) — Nichols, Chapman, Stride, Eddowes & Kelly — daftar Metropolitan Police 1888. · foto: belum tersedia (placeholder berlabel)
- **Aaron Kosminski** (tokoh · TERSANGKA HISTORIS) — Tukang cukur Polandia-Yahudi yang dicurigai polisi; tidak pernah didakwa. · foto: belum tersedia (placeholder berlabel)
- **Whitechapel, London Timur** (tempat) — Distrik miskin tempat kelima korban kanonis dibunuh. · foto: ada
- **Mitchell Street & Berner Street** (tempat) — Lokasi ganda Stride & Eddowes (30 Sep 1888). · foto: ada
- **Surat ‘Dear Boss’ 1888** (bukti) — Surat yang menamai Jack the Ripper — diyakini pakar kini palsu. · foto: ada
- **Daftar kanonis polisi** (bukti) — Lima korban yang diakui otoritas masa itu. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

London Timur 1888: lima perempuan dibunuh dalam 10 minggu. Surat-surat itu menyebut nama baru: Jack the Ripper. Identitasnya tidak pernah tertangkap.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Whitechapel, London Timur) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: soft impact.

### 02. BAB · POLLY NICHOLS — 31 Agustus 1888 — 00:12–00:28

**Narasi VO**

31 Agustus 1888, Mary Ann Nichols ditemukan tewas di Buck's Row, Whitechapel. Sepekan kemudian Annie Chapman ditemukan di Hanbury Street dengan pola serupa. London Timur mulai takut berjalan malam.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Whitechapel berdarah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 03. BAB · MALAM GANDA — 30 September 1888 — 00:28–00:44

**Narasi VO**

30 September 1888: Elizabeth Stride dibunuh di Berner Street; sejam kemudian Catherine Eddowes di Mitre Square. Dalam semalam London mencatat dua korban dalam rentang satu jam. Media menamai pelaku: Jack the Ripper.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua dalam satu malam.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 04. BAB · KELLY — 9 November 1888 — 00:44–01:02

**Narasi VO**

9 November 1888, Mary Jane Kelly (25) ditemukan tewas di kamarnya di Miller's Court. Setelah itu pembunuhan kanonis berhenti — atau pelaku berhenti. Identitasnya tidak pernah diketahui polisi London masa itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Korban terakhir kanonis.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 05. BAB · 137 TAHUN CURIGA — 1888 – kini — 01:02–01:21

**Narasi VO**

Aaron Kosminski, Montague Druitt, Francis Tumblety — ratusan tersangka dicurigai selama 137 tahun. Tidak satu pun pernah diadili atas kelima pembunuhan kanonis. DNA abad ke-21 pun belum menghasilkan identitas yang diterima pengadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Ratusan nama, nol vonis.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 06. BAB · BELUM TERPECAHKAN — Hingga kini — 01:21–01:37

**Narasi VO**

Sejarawan modern mengutamakan nama korban di atas julukan pembunuh: lima perempuan yang hidupnya direnggut. Surat ‘Dear Boss’ kini diyakini banyak pakar dibuat jurnalis demi oplah. Jack the Ripper resmi tetap belum terpecahkan — dan mungkin selamanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Misteri abadi Whitechapel.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:37–01:57

**Narasi VO**

Tidak ada siapa pun yang pernah didakwa atau divonis atas lima pembunuhan kanonis Whitechapel. Lima korban kanonis adalah daftar resmi Metropolitan Police tahun 1888. Setiap tersangka sejak itu — termasuk yang terkenal — tetap dugaan sejarah, bukan vonis.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:57–02:17

**Narasi VO**

Kampanye modern mendesak para korban disebut dengan nama & kisah hidupnya, bukan julukan pembunuhnya. Whitechapel kini kawasan wisata sejarah — dengan peringatan bisu untuk kelima perempuan itu. Misteri 1888 adalah pengingat: prasangka kelas & media bisa mengubur bukti sejak hari pertama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jack-the-ripper/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Namanya tetap perempuan-perempuan itu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi lima korban kanonis & penyelidikan. Wikipedia — Daftar korban kanonis resmi Metropolitan Police. Britannica — Surat Dear Boss & asal julukan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi lima korban kanonis & penyelidikan (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Jack_the_Ripper
- **Wikipedia** — Daftar korban kanonis resmi Metropolitan Police (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Jack_the_Ripper_victims
- **Britannica** — Surat Dear Boss & asal julukan (ensiklopedia) · keaslian surat diperdebatkan
  https://www.britannica.com/
- **The National Archives (UK)** — Operasi Ripper — arsip Metropolitan Police (resmi) · dokumen penyelidikan 1888
  https://www.nationalarchives.gov.uk/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py jack-the-ripper` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/jack-the-ripper/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±115 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±13 dtk — BAB · POLLY NICHOLS — Whitechapel berdarah.
- ±14 dtk — BAB · MALAM GANDA — Dua dalam satu malam.
- ±14 dtk — BAB · KELLY — Korban terakhir kanonis.
- ±14 dtk — BAB · 137 TAHUN CURIGA — Ratusan nama, nol vonis.
- ±16 dtk — BAB · BELUM TERPECAHKAN — Misteri abadi Whitechapel.
- ±17 dtk — VONIS/JAWABAN — Tidak ada vonis dalam 137 tahun.
- ±18 dtk — SESUDAHNYA — Namanya tetap perempuan-perempuan itu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

London Timur 1888: lima perempuan dibunuh dalam 10 minggu. / Surat-surat itu menyebut nama baru: Jack the Ripper. / Identitasnya tidak pernah tertangkap.

**BAB · POLLY NICHOLS — Whitechapel berdarah.**

31 Agustus 1888, Mary Ann Nichols ditemukan tewas di Buck's Row, Whitechapel. //
Sepekan kemudian Annie Chapman ditemukan di Hanbury Street dengan pola serupa. //
London Timur mulai takut berjalan malam.

**BAB · MALAM GANDA — Dua dalam satu malam.**

30 September 1888: Elizabeth Stride dibunuh di Berner Street; sejam kemudian Catherine Eddowes di Mitre Square. //
Dalam semalam London mencatat dua korban dalam rentang satu jam. //
Media menamai pelaku: Jack the Ripper.

**BAB · KELLY — Korban terakhir kanonis.**

9 November 1888, Mary Jane Kelly (25) ditemukan tewas di kamarnya di Miller's Court. //
Setelah itu pembunuhan kanonis berhenti — atau pelaku berhenti. //
Identitasnya tidak pernah diketahui polisi London masa itu.

**BAB · 137 TAHUN CURIGA — Ratusan nama, nol vonis.**

Aaron Kosminski, Montague Druitt, Francis Tumblety — ratusan tersangka dicurigai selama 137 tahun. //
Tidak satu pun pernah diadili atas kelima pembunuhan kanonis. //
DNA abad ke-21 pun belum menghasilkan identitas yang diterima pengadilan.

**BAB · BELUM TERPECAHKAN — Misteri abadi Whitechapel.**

Sejarawan modern mengutamakan nama korban di atas julukan pembunuh: lima perempuan yang hidupnya direnggut. //
Surat ‘Dear Boss’ kini diyakini banyak pakar dibuat jurnalis demi oplah. //
Jack the Ripper resmi tetap belum terpecahkan — dan mungkin selamanya.

**VONIS/JAWABAN — Tidak ada vonis dalam 137 tahun.**

Tidak ada siapa pun yang pernah didakwa atau divonis atas lima pembunuhan kanonis Whitechapel. //
Lima korban kanonis adalah daftar resmi Metropolitan Police tahun 1888. //
Setiap tersangka sejak itu — termasuk yang terkenal — tetap dugaan sejarah, bukan vonis.

**SESUDAHNYA — Namanya tetap perempuan-perempuan itu.**

Kampanye modern mendesak para korban disebut dengan nama & kisah hidupnya, bukan julukan pembunuhnya. //
Whitechapel kini kawasan wisata sejarah — dengan peringatan bisu untuk kelima perempuan itu. //
Misteri 1888 adalah pengingat: prasangka kelas & media bisa mengubur bukti sejak hari pertama.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Lima korban kanonis
- Aaron Kosminski
- Whitechapel, London Timur
- Mitchell Street & Berner Street
- Surat ‘Dear Boss’ 1888
- Daftar kanonis polisi
- DNA
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
