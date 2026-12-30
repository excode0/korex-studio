# MANDALAY BAY — 91 DETIK YANG TAK TERJELASKAN
**Vertikal 9:16 | Durasi VO aktual ±133 detik (voice senja) | Status: historis**

## Ringkasan editorial

Malam 1 Oktober 2017, Stephen Paddock menembak dari suite 32-135 Mandalay Bay ke kerumunan festival Route 91 Harvest di Las Vegas Strip selama sekitar 10 menit (gelombang tembakan utama 91 detik, menurut LVMPD). 60 orang tewas di lokasi (satu lagi meninggal kemudian akibat luka; total resmi sering dikutip 60–61 tergantung hitungan), 867 terluka. Paddock ditemukan tewas bunuh diri. FBI dan LVMPD tidak menetapkan motif resmi.

Stephen Paddock menembak dari suite lantai 32 Mandalay Bay pada 1 Okt 2017, menewaskan 60 orang di tempat (angka resmi FBI/LVMPD: 60 tewas di lokasi & 1 kemudian meninggal akibat luka = 61 menurut beberapa hitungan resmi akhir; forum ini memakai angka ‘60 di lokasi’ dari laporan LVMPD 2018) dan melukai 867. Paddock ditemukan tewas bunuh diri di kamar. Motifnya tidak pernah ditetapkan resmi oleh penyidik — FBI/LVMPD menyatakan tidak ada motif jelas yang ditemukan.

Peringatan konten: Penembakan massal konser. Tanpa video serangan.

Pertanyaan sentral yang dijawab narasi: Festival jadi TKP. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/mandalay-bay-las-vegas/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Stephen Paddock** (tokoh · PELAKU · TEWAS DI LOKASI) — Penembak Mandalay Bay; ditemukan tewas bunuh diri di kamar 32-135. · foto: ada
- **Korban Route 91** (tokoh · KORBAN · 60+ TEWAS) — Penonton festival country & penolong yang tewas/terluka malam itu. · foto: belum tersedia (placeholder berlabel)
- **Mandalay Bay, Las Vegas Strip** (tempat) — Hotel tempat tembakan berasal dari jendela lantai 32 suite 32-135. · foto: ada
- **Las Vegas Village (Route 91)** (tempat) — Lokasi festival country tempat kerumunan ditembaki. · foto: ada
- **Laporan LVMPD 2018** (bukti) — Rekonstruksi resmi 91 detik gelombang utama & linimasa serangan. · foto: ada
- **Kamera koridor hotel** (bukti) — Bukti pergerakan Paddock membawa koper berisi senjata ke suite. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Di atas festival country Route 91, tembakan beruntun datang dari jendela lantai 32 hotel. Motifnya hingga kini tidak diketahui siapa pun resmi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Mandalay Bay, Las Vegas Strip) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · ROUTE 91 — 1 Oktober 2017 · 22.05 — 00:10–00:30

**Narasi VO**

1 Oktober 2017 pukul 22.05, tembakan beruntun pertama terdengar di festival country Route 91 Harvest. Sumber suara berada di jendela lantai 32 Mandalay Bay di seberang jalan. Penonton mengira suara kembang api — sampai korban pertama jatuh.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Festival jadi TKP.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · 91 DETIK — 1 Oktober 2017 · malam — 00:30–00:49

**Narasi VO**

Gelombang tembakan utama berlangsung sekitar 91 detik menurut laporan LVMPD. Total serangan dari suite berlangsung sekitar 10 menit dengan jeda. 60 orang tewas di lokasi; 867 terluka — penembakan massal terburuk sejarah AS modern menurut jumlah korban.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Gelombang utama.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · SUITE 32-135 — 1 Oktober 2017 · 23.24 — 00:49–01:06

**Narasi VO**

Polisi menerobos suite 32-135 dan menemukan Stephen Paddock tewas bunuh diri. Ratusan senjata & amunisi ditemukan di kamar dan mobilnya menurut LVMPD. Tidak ada catatan manifesto yang ditemukan penyidik di lokasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Paddock ditemukan tewas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · LAPORAN RESMI — Januari 2018 — 01:06–01:22

**Narasi VO**

LVMPD merilis laporan awal Januari 2018: tidak ada motif yang dapat ditetapkan. FBI kemudian menegaskan hal serupa — tidak ada ideologi atau pesan yang ditemukan. Keluarga korban menerima laporan tanpa jawaban ‘mengapa’.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tanpa motif resmi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · VIVA LAS VEGAS — 2017 – kini — 01:22–01:38

**Narasi VO**

Las Vegas meredupkan lampu Strip sebagai penghormatan semalam setelah serangan. Monumen musisi & korban Route 91 dibangun di lokasi festival. Setiap 1 Oktober, kota itu berhenti selama 91 detik mengenang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kota yang menyala berkabung.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:38–01:58

**Narasi VO**

Stephen Paddock ditemukan tewas bunuh diri di suite Mandalay Bay pada malam serangan. LVMPD/FBI tidak menetapkan motif resmi apa pun untuk penembakan massal 1 Oktober 2017 itu. 60 orang tewas di lokasi dan 867 terluka — terburuk dalam penembakan massal AS modern.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:58–02:12

**Narasi VO**

Lokasi festival kini menjadi ruang terbuka kenangan Route 91. Keluarga korban terus menuntut jawaban motif yang tidak pernah dijawab laporan resmi. Keamanan hotel & konser massal AS berubah permanen sejak malam itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/mandalay-bay-las-vegas/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: 91 detik di Strip.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi Mandalay Bay & hitungan korban. Wikipedia — Profil Paddock & penemuan tewas di suite. Las Vegas Metropolitan Police — Laporan LVMPD atas serangan 1 Oktober 2017.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi Mandalay Bay & hitungan korban (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/2017_Las_Vegas_shooting
- **Wikipedia** — Profil Paddock & penemuan tewas di suite (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Stephen_Paddock
- **Las Vegas Metropolitan Police** — Laporan LVMPD atas serangan 1 Oktober 2017 (resmi) · 91 detik & linimasa
  https://www.lvmpd.com/
- **FBI Las Vegas** — FBI: tidak ada motif yang ditetapkan (resmi) · penyidikan motif
  https://www.fbi.gov/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py mandalay-bay-las-vegas` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/mandalay-bay-las-vegas/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±116 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±16 dtk — BAB · ROUTE 91 — Festival jadi TKP.
- ±16 dtk — BAB · 91 DETIK — Gelombang utama.
- ±14 dtk — BAB · SUITE 32-135 — Paddock ditemukan tewas.
- ±14 dtk — BAB · LAPORAN RESMI — Tanpa motif resmi.
- ±13 dtk — BAB · VIVA LAS VEGAS — Kota yang menyala berkabung.
- ±19 dtk — VONIS/JAWABAN — Pelaku tewas. Motif: tidak resmi ditemukan.
- ±14 dtk — SESUDAHNYA — 91 detik di Strip.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di atas festival country Route 91, tembakan beruntun datang dari jendela lantai 32 hotel. / Motifnya hingga kini tidak diketahui siapa pun resmi.

**BAB · ROUTE 91 — Festival jadi TKP.**

1 Oktober 2017 pukul 22.05, tembakan beruntun pertama terdengar di festival country Route 91 Harvest. //
Sumber suara berada di jendela lantai 32 Mandalay Bay di seberang jalan. //
Penonton mengira suara kembang api — sampai korban pertama jatuh.

**BAB · 91 DETIK — Gelombang utama.**

Gelombang tembakan utama berlangsung sekitar 91 detik menurut laporan LVMPD. //
Total serangan dari suite berlangsung sekitar 10 menit dengan jeda. //
60 orang tewas di lokasi; 867 terluka — penembakan massal terburuk sejarah AS modern menurut jumlah korban.

**BAB · SUITE 32-135 — Paddock ditemukan tewas.**

Polisi menerobos suite 32-135 dan menemukan Stephen Paddock tewas bunuh diri. //
Ratusan senjata & amunisi ditemukan di kamar dan mobilnya menurut LVMPD. //
Tidak ada catatan manifesto yang ditemukan penyidik di lokasi.

**BAB · LAPORAN RESMI — Tanpa motif resmi.**

LVMPD merilis laporan awal Januari 2018: tidak ada motif yang dapat ditetapkan. //
FBI kemudian menegaskan hal serupa — tidak ada ideologi atau pesan yang ditemukan. //
Keluarga korban menerima laporan tanpa jawaban ‘mengapa’.

**BAB · VIVA LAS VEGAS — Kota yang menyala berkabung.**

Las Vegas meredupkan lampu Strip sebagai penghormatan semalam setelah serangan. //
Monumen musisi & korban Route 91 dibangun di lokasi festival. //
Setiap 1 Oktober, kota itu berhenti selama 91 detik mengenang.

**VONIS/JAWABAN — Pelaku tewas. Motif: tidak resmi ditemukan.**

Stephen Paddock ditemukan tewas bunuh diri di suite Mandalay Bay pada malam serangan. //
LVMPD/FBI tidak menetapkan motif resmi apa pun untuk penembakan massal 1 Oktober 2017 itu. //
60 orang tewas di lokasi dan 867 terluka — terburuk dalam penembakan massal AS modern.

**SESUDAHNYA — 91 detik di Strip.**

Lokasi festival kini menjadi ruang terbuka kenangan Route 91. //
Keluarga korban terus menuntut jawaban motif yang tidak pernah dijawab laporan resmi. //
Keamanan hotel & konser massal AS berubah permanen sejak malam itu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Stephen Paddock
- Korban Route 91
- Mandalay Bay, Las Vegas Strip
- Las Vegas Village (Route 91)
- Laporan LVMPD 2018
- Kamera koridor hotel
- AS
- FBI
- LVMPD
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
