# MANSON — KELUARGA YANG MEMBUNUH UNTUK ‘HELTER SKELTER’
**Vertikal 9:16 | Durasi VO aktual ±146 detik (voice senja) | Status: historis**

## Ringkasan editorial

Pada malam 8–9 Agustus 1969, pengikut Charles Manson membunuh lima orang di rumah Sharon Tate (korban termasuk aktris hamil 8 bulan) di Los Angeles. Malam berikutnya Rosemary & Leno LaBianca dibunuh. Manson divonis seumur hidup (hukuman mati 1971 diubah 1972), wafat 2017. Teori ‘Helter Skelter’ (perang ras) dari jaksa Bugliosi tetap diperdebatkan.

Manson dan tiga pengikut perempuan (Susan Atkins, Leslie Van Houten, Patricia Krenwinkel) divonis mati 1971; hukuman diubah menjadi seumur hidup seiring abolisi sementara hukuman mati California (1972) — tidak seorang pun dieksekusi. Manson meninggal di penjara 19 Nov 2017. Tex Watson divonis mati lalu seumur hidup. Kejahatan diyakini terinspirasi kekacauan rasial ‘Helter Skelter’ menurut jaksa Vincent Bugliosi — teori yang diperdebatkan sejarawan.

Peringatan konten: Pembunuhan massal. Nama korban diutamakan.

Pertanyaan sentral yang dijawab narasi: Lima nyawa di satu rumah. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/charles-manson/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Charles Manson** (tokoh · TERPIDANA SEUMUR HIDUP · WAFAT 2017) — Pemimpin sekte ‘Keluarga’; tidak membunuh langsung menurut dakwaan. · foto: ada
- **Sharon Tate** (tokoh · KORBAN · 26 TAHUN) — Aktris hamil 8 bulan, korban malam 9 Agustus 1969. · foto: ada
- **Vincent Bugliosi** (tokoh · JAKSA PENUNTUT) — Membangun teori ‘Helter Skelter’ di sidang 1970—71. · foto: ada
- **10050 Cielo Drive, Los Angeles** (tempat) — Rumah Tate tempat lima korban tewas 9 Agustus 1969. · foto: ada
- **Los Feliz, Los Angeles** (tempat) — Rumah LaBianca, lokasi pembunuhan malam kedua. · foto: ada
- **Tulisan ‘PEACE’ & ‘Helter Skelter’** (bukti) — Coretan di dinding TKP yang menjadi inti teori jaksa. · foto: ada
- **Buku Helter Skelter (1974)** (bukti) — Karya Bugliosi yang mempopulerkan teori motif. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Manson tidak memegang pisau di malam itu. Ia hanya memerintahkan ‘keluarga’-nya — dan sembilan orang tewas dalam dua malam.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (10050 Cielo Drive, Los Angeles) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · CIELO DRIVE — 9 Agustus 1969 — 00:08–00:30

**Narasi VO**

Malam 9 Agustus 1969, pengikut Manson memasuki rumah di 10050 Cielo Drive, Los Angeles. Sharon Tate (26, hamil 9 bulan), Jay Sebring, Wojtek Frykowski, Abigail Folger, dan Steven Parent tewas. Di dinding ditulis kata ‘PIG’ dengan darah — menurut dakwaan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lima nyawa di satu rumah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · MALAM KEDUA — 10 Agustus 1969 — 00:30–00:47

**Narasi VO**

Malam berikutnya, pengusaha Rosemary & Leno LaBianca dibunuh di rumah mereka di Los Feliz. Kata ‘WAR’ dan ‘HELTER SKELTER’ ditulis di dinding dan kulkas. Polisi baru menghubungkan dua TKP setelah pengakuan Susan Atkins bocor ke media.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: LaBianca dibunuh.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · SIDANG — 1970 – 1971 — 00:47–01:10

**Narasi VO**

Sidang dibuka 1970. Jaksa Vincent Bugliosi mendakwa Manson memerintahkan pembunuhan demi memicu perang ras — ‘Helter Skelter’. Empat perempuan terdakwa (Atkins, Krenwinkel, Van Houten, Kasabian) mengukir X di dahi sebagai solidaritas. 15 Januari 1971: Manson dan tiga perempuan divonis mati.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Teori ‘Helter Skelter’.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · MATI MENJADI SEUMUR HIDUP — 1972 — 01:10–01:26

**Narasi VO**

1972 Mahkamah Agung California membatalkan hukuman mati di negara bagian itu. Von-mati Manson dan pengikutnya menjadi seumur hidup dengan kemungkinan parole. Tidak satu pun dieksekusi atas kasus Tate–LaBianca.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Hukuman mati dibatalkan CA.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · MANSON WAFAT — 19 November 2017 — 01:26–01:45

**Narasi VO**

Manson meninggal dalam tahanan usia 83 tahun pada 19 November 2017. Tiga perempuan pengikutnya berulang kali ditolak parole; Krenwinkel & Van Houten masih menjalani seumur hidup hingga kini menurut DOC California. Atkins meninggal 2009.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pemimpin sekte itu mati di penjara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:45–02:06

**Narasi VO**

Manson dan tiga pengikut perempuan divonis mati 1971; diubah menjadi seumur hidup pada 1972. Tex Watson juga menjalani seumur hidup sejak 1971. Manson wafat 2017 dalam tahanan; tidak pernah dieksekusi negara.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 02:06–02:25

**Narasi VO**

Rumah Cielo Drive dihancurkan 1994; lahan kosong itu tetap menjadi situs ziarah bisu. Teori perang ras Bugliosi diperdebatkan sejarawan hingga hari ini — motif Manson belum final. Sembilan nama korban Tate–LaBianca dibacakan lebih dulu daripada nama pembunuhnya, seharusnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/charles-manson/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Helter Skelter belum usai dibaca.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil Manson & sidang Tate–LaBianca. Wikipedia — Kronologi sembilan korban dua malam. Britannica — Helter Skelter — buku jaksa Vincent Bugliosi (teori jaksa).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil Manson & sidang Tate–LaBianca (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Charles_Manson
- **Wikipedia** — Kronologi sembilan korban dua malam (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Tate%E2%80%93LaBianca_murders
- **Britannica** — Helter Skelter — buku jaksa Vincent Bugliosi (teori jaksa) (ensiklopedia) · motif menurut penuntut
  https://www.britannica.com/topic/Helter-Skelter
- **California DOC (CDCR)** — Kematian Manson 19 November 2017 — siaran pers resmi CDCR (resmi) · wafat di penjara
  https://www.cdcr.ca.gov/news/2017/11/19/inmate-charles-manson-dies-of-natural-causes

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 0 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py charles-manson` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/charles-manson/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±118 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±18 dtk — BAB · CIELO DRIVE — Lima nyawa di satu rumah.
- ±16 dtk — BAB · MALAM KEDUA — LaBianca dibunuh.
- ±18 dtk — BAB · SIDANG — Teori ‘Helter Skelter’.
- ±12 dtk — BAB · MATI MENJADI SEUMUR HIDUP — Hukuman mati dibatalkan CA.
- ±15 dtk — BAB · MANSON WAFAT — Pemimpin sekte itu mati di penjara.
- ±14 dtk — VONIS/JAWABAN — Seumur hidup, bukan mati.
- ±17 dtk — SESUDAHNYA — Helter Skelter belum usai dibaca.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Manson tidak memegang pisau di malam itu. / Ia hanya memerintahkan ‘keluarga’-nya — dan sembilan orang tewas dalam dua malam.

**BAB · CIELO DRIVE — Lima nyawa di satu rumah.**

Malam 9 Agustus 1969, pengikut Manson memasuki rumah di 10050 Cielo Drive, Los Angeles. //
Sharon Tate (26, hamil 9 bulan), Jay Sebring, Wojtek Frykowski, Abigail Folger, dan Steven Parent tewas. //
Di dinding ditulis kata ‘PIG’ dengan darah — menurut dakwaan.

**BAB · MALAM KEDUA — LaBianca dibunuh.**

Malam berikutnya, pengusaha Rosemary & Leno LaBianca dibunuh di rumah mereka di Los Feliz. //
Kata ‘WAR’ dan ‘HELTER SKELTER’ ditulis di dinding dan kulkas. //
Polisi baru menghubungkan dua TKP setelah pengakuan Susan Atkins bocor ke media.

**BAB · SIDANG — Teori ‘Helter Skelter’.**

Sidang dibuka 1970. / Jaksa Vincent Bugliosi mendakwa Manson memerintahkan pembunuhan demi memicu perang ras — ‘Helter Skelter’. //
Empat perempuan terdakwa (Atkins, Krenwinkel, Van Houten, Kasabian) mengukir X di dahi sebagai solidaritas. //
15 Januari 1971: Manson dan tiga perempuan divonis mati.

**BAB · MATI MENJADI SEUMUR HIDUP — Hukuman mati dibatalkan CA.**

1972 Mahkamah Agung California membatalkan hukuman mati di negara bagian itu. //
Von-mati Manson dan pengikutnya menjadi seumur hidup dengan kemungkinan parole. //
Tidak satu pun dieksekusi atas kasus Tate–LaBianca.

**BAB · MANSON WAFAT — Pemimpin sekte itu mati di penjara.**

Manson meninggal dalam tahanan usia 83 tahun pada 19 November 2017. //
Tiga perempuan pengikutnya berulang kali ditolak parole; Krenwinkel & Van Houten masih menjalani seumur hidup hingga kini menurut DOC California. //
Atkins meninggal 2009.

**VONIS/JAWABAN — Seumur hidup, bukan mati.**

Manson dan tiga pengikut perempuan divonis mati 1971; diubah menjadi seumur hidup pada 1972. //
Tex Watson juga menjalani seumur hidup sejak 1971. //
Manson wafat 2017 dalam tahanan; tidak pernah dieksekusi negara.

**SESUDAHNYA — Helter Skelter belum usai dibaca.**

Rumah Cielo Drive dihancurkan 1994; lahan kosong itu tetap menjadi situs ziarah bisu. //
Teori perang ras Bugliosi diperdebatkan sejarawan hingga hari ini — motif Manson belum final. //
Sembilan nama korban Tate–LaBianca dibacakan lebih dulu daripada nama pembunuhnya, seharusnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Charles Manson
- Sharon Tate
- Vincent Bugliosi
- 10050 Cielo Drive, Los Angeles
- Los Feliz, Los Angeles
- Tulisan ‘PEACE’ & ‘Helter Skelter’
- Buku Helter Skelter (1974)
- DOC
- HELTER
- PIG
- TKP
- WAR
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
