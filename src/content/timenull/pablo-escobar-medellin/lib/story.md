# PABLO ESCOBAR — RAJA KOKAIN YANG MEMBELI NEGERI
**Vertikal 9:16 | Durasi VO aktual ±146 detik (voice senja) | Status: historis**

## Ringkasan editorial

Pablo Escobar memimpin Kartel Medellín yang menguasai mayoritas kokain dunia pada 1980-an, membunuh ratusan polisi, hakim, jurnalis, dan politikus — termasuk kandidat presiden Luis Carlos Galán (1989) dan ledakan Avianca Penerbangan 203 (110 tewas). Ia menyerahkan diri 1991 ke penjara ‘La Catedral’ yang ia bangun sendiri, kabur 1992, dan tewas tertembak polisi 2 Desember 1993.

Pablo Escobar tidak pernah divonis pengadilan atas pembunuhan massal yang didakwakan tetapi tewas tertembak polisi Kolombia (dengan dukungan unit Search Bloc & intelijen AS) pada 2 Des 1993 di Medellín. Sikap negara: ia adalah buronan teroris-narkotika yang dibunuh dalam operasi penangkapan — bukan eksekusi vonis pengadilan. Korban perang kartelnya ditaksir ribuan menurut Komisi Kebenaran Kolombia & pemberitaan.

Peringatan konten: Perang kartel narkotika & pembunuhan massal. Tanpa detail eksekusi.

Pertanyaan sentral yang dijawab narasi: Medellín menguasai pasar dunia. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/pablo-escobar-medellin/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Pablo Escobar** (tokoh · BURONAN · TEWAS 1993) — Pemimpin Kartel Medellín; tewas tertembak polisi 2 Des 1993. · foto: ada
- **Luis Carlos Galán** (tokoh · KORBAN · KANDIDAT PRESIDEN) — Dibunuh 1989 — titik perang negara vs kartel menurut sejarawan. · foto: ada
- **Polisi Nasional Kolombia & Search Bloc** (tokoh · UNIT PENANGKAP) — Unit yang memburu Escobar hingga tewas di Medellín. · foto: belum tersedia (placeholder berlabel)
- **Medellín, Kolombia** (tempat) — Basis Kartel Medellín & lokasi kematian Escobar 1993. · foto: ada
- **La Catedral, Envigado** (tempat) — Penjara mewah buatan Escobar tempat ia menyerahkan diri 1991. · foto: ada
- **Ledakan Avianca 203 (1989)** (bukti) — Bom pesawat 110 tewas — dakwaan teror kartel menurut penyidik. · foto: ada
- **La Catedral (penjara Escobar)** (bukti) — Penjara pribadi tempat Escobar ditahan 1991 sebelum kabur. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:13

**Narasi VO**

Di Medellín, Pablo Escobar membangun takhta kokainnya sendiri. 2 Desember 1993, atap-atap kota itu menjadi kuburannya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Medellín, Kolombia) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · RAJA KOKAIN — 1976 – 1980-an — 00:13–00:35

**Narasi VO**

1970-an–80-an Pablo Escobar membangun Kartel Medellín menjadi pemasok kokain terbesar dunia ke AS. Ia membeli politikus, polisi, dan hakim — yang tidak bisa dibeli, dibunuh. Forbes menamainya salah satu orang terkaya dunia, sementara Medellín menjadi ibu kota kekerasan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Medellín menguasai pasar dunia.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · GALÁN — 18 Agustus 1989 — 00:35–00:52

**Narasi VO**

18 Agustus 1989, kandidat presiden Luis Carlos Galán ditembak di Soacha, Bogotá. Negara Kolombia menyatakan perang total terhadap kartel narkotika. Pembunuhan hakim & jurnalis menjadi musim berikutnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kandidat presiden dibunuh.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · AVIANCA 203 — 27 November 1989 — 00:52–01:13

**Narasi VO**

27 November 1989 bom menghancurkan Avianca Penerbangan 203 di udara — 110 orang tewas. Sasaran yang dimaksud adalah kandidat presiden César Gaviria yang tidak menaiki pesawat itu. Dunia menyebut Medellín sebagai perang terbuka kartel vs negara.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bom di udara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · LA CATEDRAL — 1991 – 1992 — 01:13–01:29

**Narasi VO**

1991 Escobar menyerahkan diri ke ‘La Catedral’ — penjara mewah yang ia bangun & jaga sendiri. Setahun kemudian ia kabur setelah pemerintah mencoba memindahkannya. Pemburuan besar-besaran dimulai oleh Search Bloc Kolombia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Penjara buatannya sendiri.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · ATAP MEDELLÍN — 2 Desember 1993 — 01:29–01:45

**Narasi VO**

2 Desember 1993, polisi menemukannya di atap rumah persembunyian di Medellín. Escobar tertembak mati dalam baku tembakan pelarian. Kartel Medellín runtuh — perang narkotika Kolombia tidak ikut mati bersamanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Escobar tewas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:45–02:06

**Narasi VO**

Pablo Escobar tidak pernah divonis pengadilan atas kejahatan-kejahatannya. Ia tewas tertembak polisi Kolombia pada 2 Desember 1993 dalam operasi penangkapan. Ribuan korban perang kartelnya — polisi, hakim, jurnalis, warga sipil — dicatat Komisi Kebenaran Kolombia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 02:06–02:25

**Narasi VO**

Medellín berubah dari ‘ibu kota pembunuhan dunia’ menjadi kota dengan perpustakaan & kereta gantung untuk barrios miskin. Keluarga korban Escobar mendirikan museum peringatan tandingan terhadap narco-tourism. Ekonomi kokain berpindah tangan — pelajaran Medellín: membunuh raja tidak membunuh pasar.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/pablo-escobar-medellin/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Medellín belajar hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil Escobar, Kartel Medellín & kematian 1993. Wikipedia — Sejarah kartel & perang terhadap negara. BBC News — Kematian Escobar 2 Desember 1993.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil Escobar, Kartel Medellín & kematian 1993 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Pablo_Escobar
- **Wikipedia** — Sejarah kartel & perang terhadap negara (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Medell%C3%ADn_Cartel
- **BBC News** — Kematian Escobar 2 Desember 1993 (berita) · Medellín
  https://www.bbc.com/news
- **Britannica** — Avianca Flight 203 dibom (1989) (ensiklopedia) · 110 korban penerbangan
  https://www.britannica.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py pablo-escobar-medellin` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/pablo-escobar-medellin/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±116 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±17 dtk — BAB · RAJA KOKAIN — Medellín menguasai pasar dunia.
- ±12 dtk — BAB · GALÁN — Kandidat presiden dibunuh.
- ±16 dtk — BAB · AVIANCA 203 — Bom di udara.
- ±14 dtk — BAB · LA CATEDRAL — Penjara buatannya sendiri.
- ±13 dtk — BAB · ATAP MEDELLÍN — Escobar tewas.
- ±16 dtk — VONIS/JAWABAN — Tewas diburu. Tidak pernah divonis.
- ±17 dtk — SESUDAHNYA — Medellín belajar hidup.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di Medellín, Pablo Escobar membangun takhta kokainnya sendiri. / 2 Desember 1993, atap-atap kota itu menjadi kuburannya.

**BAB · RAJA KOKAIN — Medellín menguasai pasar dunia.**

1970-an–80-an Pablo Escobar membangun Kartel Medellín menjadi pemasok kokain terbesar dunia ke AS. //
Ia membeli politikus, polisi, dan hakim — yang tidak bisa dibeli, dibunuh. //
Forbes menamainya salah satu orang terkaya dunia, sementara Medellín menjadi ibu kota kekerasan.

**BAB · GALÁN — Kandidat presiden dibunuh.**

18 Agustus 1989, kandidat presiden Luis Carlos Galán ditembak di Soacha, Bogotá. //
Negara Kolombia menyatakan perang total terhadap kartel narkotika. //
Pembunuhan hakim & jurnalis menjadi musim berikutnya.

**BAB · AVIANCA 203 — Bom di udara.**

27 November 1989 bom menghancurkan Avianca Penerbangan 203 di udara — 110 orang tewas. //
Sasaran yang dimaksud adalah kandidat presiden César Gaviria yang tidak menaiki pesawat itu. //
Dunia menyebut Medellín sebagai perang terbuka kartel vs negara.

**BAB · LA CATEDRAL — Penjara buatannya sendiri.**

1991 Escobar menyerahkan diri ke ‘La Catedral’ — penjara mewah yang ia bangun & jaga sendiri. //
Setahun kemudian ia kabur setelah pemerintah mencoba memindahkannya. //
Pemburuan besar-besaran dimulai oleh Search Bloc Kolombia.

**BAB · ATAP MEDELLÍN — Escobar tewas.**

2 Desember 1993, polisi menemukannya di atap rumah persembunyian di Medellín. //
Escobar tertembak mati dalam baku tembakan pelarian. //
Kartel Medellín runtuh — perang narkotika Kolombia tidak ikut mati bersamanya.

**VONIS/JAWABAN — Tewas diburu. Tidak pernah divonis.**

Pablo Escobar tidak pernah divonis pengadilan atas kejahatan-kejahatannya. //
Ia tewas tertembak polisi Kolombia pada 2 Desember 1993 dalam operasi penangkapan. //
Ribuan korban perang kartelnya — polisi, hakim, jurnalis, warga sipil — dicatat Komisi Kebenaran Kolombia.

**SESUDAHNYA — Medellín belajar hidup.**

Medellín berubah dari ‘ibu kota pembunuhan dunia’ menjadi kota dengan perpustakaan & kereta gantung untuk barrios miskin. //
Keluarga korban Escobar mendirikan museum peringatan tandingan terhadap narco-tourism. //
Ekonomi kokain berpindah tangan — pelajaran Medellín: membunuh raja tidak membunuh pasar.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Pablo Escobar
- Luis Carlos Galán
- Polisi Nasional Kolombia & Search Bloc
- Medellín, Kolombia
- La Catedral, Envigado
- Ledakan Avianca 203 (1989)
- La Catedral (penjara Escobar)
- AS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
