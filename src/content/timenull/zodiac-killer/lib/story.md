# ZODIAC — SURAT YANG TAK PERNAH TERTANGKAP
**Vertikal 9:16 | Durasi VO aktual ±162 detik (voice senja) | Status: belum-terpecahkan**

## Ringkasan editorial

Antara Desember 1968 dan Oktober 1969, lima orang dibunuh dan dua selamat diserang di California Utara oleh pelaku yang menyebut dirinya ‘Zodiac’. Ia mengirim surat & sandi ke surat kabar (408, 340, 13, 32 karakter) menantang polisi. Sandi 340 terpecahkan pada 2020 oleh pemecah amatir. Arthur Leigh Allen adalah tersangka historis utama yang tidak pernah didakwa. Identitas Zodiac resmi belum terpecahkan.

Zodiac tidak pernah ditangkap atau diidentifikasi secara hukum. Tersangka utama historis Arthur Leigh Allen tidak pernah didakwa dan wafat 1992; tes DNA kemudian tidak menguatkan kaitannya. Sebanyak 5 korban tewas terkonfirmasi (2 selamat) menurut LAPD/FBI; Zodiac mengklaim korban lebih banyak dalam suratnya — klaim itu tidak terverifikasi.

Peringatan konten: Pembunuhan berantai anonim. Tanpa reproduksi konten surat yang mengerikan.

Pertanyaan sentral yang dijawab narasi: Lake Herman Road. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/zodiac-killer/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Arthur Leigh Allen** (tokoh · TERSANGKA HISTORIS · TIDAK DIDAKWA) — Subjek utama penyelidikan; wafat 1992 tanpa dakwaan. · foto: ada
- **Korban terkonfirmasi (5 tewas)** (tokoh · KORBAN RESMI) — David Faraday, Betty Lou Jensen, Darlene Ferrin, Bryan Hartnell (selamat), Paul Stine, Cecelia Shepard, Mike Mageau (selamat). · foto: belum tersedia (placeholder berlabel)
- **Lake Herman Road, Benicia** (tempat) — TKP korban pertama, 20 Desember 1968. · foto: belum tersedia (placeholder berlabel)
- **Washington Street, San Francisco** (tempat) — TKP Paul Stine, 11 Oktober 1969 — terakhir terkonfirmasi. · foto: ada
- **Sandi 408 & 340** (bukti) — Dua sandi Zodiac; 340 terpecahkan 2020 oleh pemecah amatir. · foto: ada
- **Sandi 13 & 32 (belum terpecahkan)** (bukti) — Masih belum terpecahkan menurut FBI hingga kini. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

‘Ini Zodiac Berbicara.’ Surat-surat itu meneror California sepanjang 1969 — dan pembunuhnya tak pernah ditemukan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Washington Street, San Francisco) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: soft impact.

### 02. BAB · KORBAN PERTAMA — 20 Desember 1968 — 00:11–00:28

**Narasi VO**

20 Desember 1968, David Faraday (17) dan Betty Lou Jensen (16) ditembak di mobil di Lake Herman Road. Media menyebut serangan misterius pertama di wilayah itu. Setengah tahun kemudian, surat pertama tiba.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lake Herman Road.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 03. BAB · SURAT PERTAMA — 4 Juli 1969 — 00:28–00:49

**Narasi VO**

Juli 1969, tiga surat kabar menerima surat bertanda tangan misterius: assassin menyebut dirinya ‘Zodiac’. Ia mengklaim membunuh pasangan lain di Blue Rock Springs (Darlene Ferrin tewas, Mike Mageau selamat). Surat-surat itu disertai sandi yang menantang kriptografer amatir seluruh Amerika.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: ‘Ini Zodiac Berbicara’.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 04. BAB · DANAU BERRYESSA — September 1969 — 00:49–01:09

**Narasi VO**

27 September 1969, Bryan Hartnell & Cecelia Shepard diserang di Lake Berryessa; Hartnell selamat, Shepard tewas dua hari kemudian. Pelaku memakai tudung dengan lambang lingkar-silang di dada. Untuk pertama kali, kru kabar menyebutnya pembunuh berantai aktif.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua dipotong, satu selamat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 05. BAB · STINE — 11 Oktober 1969 — 01:09–01:25

**Narasi VO**

11 Oktober 1969, sopir taksi Paul Stine ditembak di Washington Street, San Francisco. Saksi terakhir melihat pelaku meninggalkan taksi dengan santai. Itulah serangan Zodiac terakhir yang terkonfirmasi polisi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Korban terakhir terkonfirmasi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 06. BAB · 340 TERPECAHKAN — 2020 — 01:25–01:46

**Narasi VO**

Desember 2020, tim pemecah amatir (David Oranchak dkk.) mengumumkan sandi 340 terpecahkan setelah 51 tahun. Isinya tidak menyebut nama — hanya ejekan dingin penulisnya. Sandi 13 & 32 milik Zodiac hingga kini belum terpecahkan menurut FBI.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Amatir memenangkan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 07. BAB · BELUM TERTANGKAP — Hingga kini — 01:46–02:04

**Narasi VO**

Arthur Leigh Allen, tersangka historis utama, tidak pernah didakwa dan wafat 1992. Tes DNA modern tidak mengonfirmasi identitas lain siapa pun di pengadilan. Zodiac resmi adalah kasus belum terpecahkan — hingga ada nama yang dibuktikan hukum.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama yang hilang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 02:04–02:22

**Narasi VO**

Zodiac tidak pernah ditangkap, diadili, atau diidentifikasi secara hukum siapa pun. Arthur Leigh Allen adalah tersangka historis yang tidak pernah didakwa. Lima korban tewas terkonfirmasi; klaim korban Zodiac yang lebih banyak tidak terverifikasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:22–02:42

**Narasi VO**

FBI masih menerima petunjuk Zodiac dan mengarsipkan sandi 13 & 32 sebagai belum terpecahkan. Keluarga korban menolak mitos: jurnalisme kini menyebut nama korban sebelum julukan pembunuh. 340 terpecahkan oleh amatir — pelajaran bahwa kasus dingin bisa hidup dari data terbuka.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/zodiac-killer/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Sandi yang menunggu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi serangan, surat & sandi. Wikipedia — Profil tersangka historis Allen. FBI — Zodiac — berkas FBI.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi serangan, surat & sandi (ensiklopedia)
  https://en.wikipedia.org/wiki/Zodiac_Killer
- **Wikipedia** — Profil tersangka historis Allen (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Arthur_Leigh_Allen
- **FBI** — Zodiac — berkas FBI (resmi) · korban terkonfirmasi & surat
  https://www.fbi.gov/history/famous-cases/zodiac-killer
- **BBC News** — Sandi 340 terpecahkan (2020) (berita) · pemecahan amatir 2020
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py zodiac-killer` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/zodiac-killer/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±132 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±14 dtk — BAB · KORBAN PERTAMA — Lake Herman Road.
- ±17 dtk — BAB · SURAT PERTAMA — ‘Ini Zodiac Berbicara’.
- ±16 dtk — BAB · DANAU BERRYESSA — Dua dipotong, satu selamat.
- ±12 dtk — BAB · STINE — Korban terakhir terkonfirmasi.
- ±16 dtk — BAB · 340 TERPECAHKAN — Amatir memenangkan.
- ±16 dtk — BAB · BELUM TERTANGKAP — Nama yang hilang.
- ±15 dtk — VONIS/JAWABAN — Tidak ada vonis. Tidak ada nama resmi.
- ±18 dtk — SESUDAHNYA — Sandi yang menunggu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

‘Ini Zodiac Berbicara.’ Surat-surat itu meneror California sepanjang 1969 — dan pembunuhnya tak pernah ditemukan.

**BAB · KORBAN PERTAMA — Lake Herman Road.**

20 Desember 1968, David Faraday (17) dan Betty Lou Jensen (16) ditembak di mobil di Lake Herman Road. //
Media menyebut serangan misterius pertama di wilayah itu. //
Setengah tahun kemudian, surat pertama tiba.

**BAB · SURAT PERTAMA — ‘Ini Zodiac Berbicara’.**

Juli 1969, tiga surat kabar menerima surat bertanda tangan misterius: assassin menyebut dirinya ‘Zodiac’. //
Ia mengklaim membunuh pasangan lain di Blue Rock Springs (Darlene Ferrin tewas, Mike Mageau selamat). //
Surat-surat itu disertai sandi yang menantang kriptografer amatir seluruh Amerika.

**BAB · DANAU BERRYESSA — Dua dipotong, satu selamat.**

27 September 1969, Bryan Hartnell & Cecelia Shepard diserang di Lake Berryessa; Hartnell selamat, Shepard tewas dua hari kemudian. //
Pelaku memakai tudung dengan lambang lingkar-silang di dada. //
Untuk pertama kali, kru kabar menyebutnya pembunuh berantai aktif.

**BAB · STINE — Korban terakhir terkonfirmasi.**

11 Oktober 1969, sopir taksi Paul Stine ditembak di Washington Street, San Francisco. //
Saksi terakhir melihat pelaku meninggalkan taksi dengan santai. //
Itulah serangan Zodiac terakhir yang terkonfirmasi polisi.

**BAB · 340 TERPECAHKAN — Amatir memenangkan.**

Desember 2020, tim pemecah amatir (David Oranchak dkk.) mengumumkan sandi 340 terpecahkan setelah 51 tahun. //
Isinya tidak menyebut nama — hanya ejekan dingin penulisnya. //
Sandi 13 & 32 milik Zodiac hingga kini belum terpecahkan menurut FBI.

**BAB · BELUM TERTANGKAP — Nama yang hilang.**

Arthur Leigh Allen, tersangka historis utama, tidak pernah didakwa dan wafat 1992. //
Tes DNA modern tidak mengonfirmasi identitas lain siapa pun di pengadilan. //
Zodiac resmi adalah kasus belum terpecahkan — hingga ada nama yang dibuktikan hukum.

**VONIS/JAWABAN — Tidak ada vonis. Tidak ada nama resmi.**

Zodiac tidak pernah ditangkap, diadili, atau diidentifikasi secara hukum siapa pun. //
Arthur Leigh Allen adalah tersangka historis yang tidak pernah didakwa. //
Lima korban tewas terkonfirmasi; klaim korban Zodiac yang lebih banyak tidak terverifikasi.

**SESUDAHNYA — Sandi yang menunggu.**

FBI masih menerima petunjuk Zodiac dan mengarsipkan sandi 13 & 32 sebagai belum terpecahkan. //
Keluarga korban menolak mitos: jurnalisme kini menyebut nama korban sebelum julukan pembunuh. //
340 terpecahkan oleh amatir — pelajaran bahwa kasus dingin bisa hidup dari data terbuka.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Arthur Leigh Allen
- Korban terkonfirmasi (5 tewas)
- Lake Herman Road, Benicia
- Washington Street, San Francisco
- Sandi 408 & 340
- Sandi 13 & 32 (belum terpecahkan)
- DNA
- FBI
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
