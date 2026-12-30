# CHRISTCHURCH — JUMAT DI DUA MASJID
**Vertikal 9:16 | Durasi VO aktual ±121 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Brenton Tarrant, berusia 28 tahun, menembaki Masjid Al Noor dan Masjid Linwood di Christchurch pada 15 Maret 2019, menewaskan 51 jemaah dan melukai 40. Ia menyiarkan langsung serangan itu (video kemudian dilarang disebar di NZ). Tarrant mengaku bersalah 2020 dan menjadi terpidana pertama NZ dengan seumur hidup tanpa parole. Laporan Royal Commission mengkritik kegagalan pengawasan keamanan terhadap radikalisasi daring.

Brenton Tarrant mengaku bersalah 2020 dan menjadi terpidana pertama di Selandia Baru yang dijatuhi hukuman seumur hidup tanpa parole (seumur hidup ‘tanpa pembebasan’) pada 2020. 51 orang tewas di Masjid Al Noor & Linwood; 40 terluka. Laporan Royal Commission (2020) menyimpulkan kegagalan agensi keamanan NZ dalam memantau ancaman supremasi kulit putih daring.

Peringatan konten: Penembakan massal di rumah ibadah. Tanpa video serangan (dilarang di NZ).

Pertanyaan sentral yang dijawab narasi: Dua masjid diserang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/christchurch-shootings/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Brenton Tarrant** (tokoh · TERPIDANA · SEUMUR HIDUP TANPA PAROLE) — Mengaku bersalah 2020; terpidana pertama NZ tanpa kemungkinan parole. · foto: belum tersedia (placeholder berlabel)
- **51 korban Christchurch** (tokoh · KORBAN · DUA MASJID) — Jemaah Al Noor & Linwood dari berbagai latar negara dan usia. · foto: ada
- **Masjid Al Noor, Christchurch** (tempat) — Lokasi serangan pertama, 15 Maret 2019. · foto: ada
- **Pengadilan Tinggi Christchurch** (tempat) — Tempat Tarrant dijatuhi seumur hidup tanpa parole (2020). · foto: ada
- **Laporan Royal Commission (2020)** (bukti) — Temuan kegagalan agensi keamanan NZ terhadap ancaman daring. · foto: ada
- **Larangan video serangan (NZ)** (bukti) — Pemerintah NZ melarang penyebaran video & manifesto penyerang. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Jumat 15 Maret 2019, penyerang masuk Masjid Al Noor saat salat. 51 orang dari berbagai negara tidak pulang ke rumahnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Masjid Al Noor, Christchurch) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: soft impact.

### 02. BAB · JUMAT ITU — 15 Maret 2019 · 13.40 — 00:10–00:29

**Narasi VO**

Jumat 15 Maret 2019 pukul 13.40, Brenton Tarrant membuka tembakan di Masjid Al Noor, Christchurch. Serangan kedua menyusul di Masjid Linwood beberapa menit kemudian. 51 orang tewas; 40 terluka. Selandia Baru berduka nasional.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua masjid diserang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 03. BAB · DITANGKAP HIDUP — 16 Maret 2019 — 00:29–00:42

**Narasi VO**

Tarrant ditangkap hidup tak jauh dari lokasi kedua oleh polisi yang berpatroli. Perdana Menteri Jacinda Ardern menyebutnya aksi terorisme ekstremis sayap kanan. NZ menyatakan hari berkabung nasional.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Penangkapan di jalan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 04. BAB · MENGAKU BERSALAH — 2020 — 00:42–00:59

**Narasi VO**

Tarrant mengaku bersalah atas 51 pembunuhan dan 40 percobaan pembunuhan. Hakim menjatuhkan seumur hidup tanpa parole — yang pertama dalam sejarah hukum NZ. Ia tidak akan pernah mengajukan pembebasan bersyarat di depan dewan parole.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seumur hidup tanpa parole.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 05. BAB · KOMISI KEBENARAN — Desember 2020 — 00:59–01:13

**Narasi VO**

Laporan Royal Commission menyatakan agensi mengabaikan ancaman supremasi kulit putih di internet. Banyak mata menuntut reformasi pengawasan ekstremisme daring NZ. Keluarga korban menuntut pengakuan sistemik itu ditindaklanjuti.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Royal Commission bicara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 06. BAB · ‘KINDNESS’ — 2019 – kini — 01:13–01:29

**Narasi VO**

Perdana Menteri Ardern memeluk komunitas Muslim korban dalam kunjungan — ikon ‘kindness’ nasional. Masjid-masjid itu dibangun kembali dan dibuka dengan pagar kenangan. 51 nama dibacakan tiap 15 Maret di Christchurch.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Selandia Baru mengingat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:29–01:47

**Narasi VO**

Brenton Tarrant mengaku bersalah atas 51 pembunuhan (2020). Ia adalah terpidana pertama Selandia Baru yang dijatuhi seumur hidup tanpa kemungkinan parole. Laporan Royal Commission menyimpulkan kegagalan pengawasan keamanan terhadap ancaman daring.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:47–02:01

**Narasi VO**

Masjid Al Noor & Linwood dibuka kembali dengan monumen kecil untuk korban. NZ mengkriminalkan penyebaran video & manifesto penyerang tersebut. Komunitas Muslim Christchurch mendirikan program ‘kindness’ lintas iman tahunan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/christchurch-shootings/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: 51 nama, tiap 15 Maret.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi serangan dua masjid & vonis Tarrant. Wikipedia — Profil Tarrant & seumur hidup tanpa parole. Royal Commission NZ — Ringkasan eksekutif Laporan Royal Commission Christchurch (2020).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi serangan dua masjid & vonis Tarrant (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Christchurch_mosque_shootings
- **Wikipedia** — Profil Tarrant & seumur hidup tanpa parole (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Brenton_Tarrant
- **Royal Commission NZ** — Ringkasan eksekutif Laporan Royal Commission Christchurch (2020) (resmi) · kegagalan agensi keamanan
  https://christchurchattack.royalcommission.nz/the-report/executive-summary-2/executive-summary
- **BBC News** — Vonis seumur hidup tanpa parole Tarrant (27 Agu 2020) (berita) · pengadilan tinggi 2020
  https://www.bbc.co.uk/news/world-asia-53919624

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py christchurch-shootings` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/christchurch-shootings/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±103 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±15 dtk — BAB · JUMAT ITU — Dua masjid diserang.
- ±12 dtk — BAB · DITANGKAP HIDUP — Penangkapan di jalan.
- ±15 dtk — BAB · MENGAKU BERSALAH — Seumur hidup tanpa parole.
- ±12 dtk — BAB · KOMISI KEBENARAN — Royal Commission bicara.
- ±13 dtk — BAB · ‘KINDNESS’ — Selandia Baru mengingat.
- ±14 dtk — VONIS/JAWABAN — Seumur hidup tanpa parole — yang pertama di NZ.
- ±13 dtk — SESUDAHNYA — 51 nama, tiap 15 Maret.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Jumat 15 Maret 2019, penyerang masuk Masjid Al Noor saat salat. / 51 orang dari berbagai negara tidak pulang ke rumahnya.

**BAB · JUMAT ITU — Dua masjid diserang.**

Jumat 15 Maret 2019 pukul 13.40, Brenton Tarrant membuka tembakan di Masjid Al Noor, Christchurch. //
Serangan kedua menyusul di Masjid Linwood beberapa menit kemudian. //
51 orang tewas; 40 terluka. / Selandia Baru berduka nasional.

**BAB · DITANGKAP HIDUP — Penangkapan di jalan.**

Tarrant ditangkap hidup tak jauh dari lokasi kedua oleh polisi yang berpatroli. //
Perdana Menteri Jacinda Ardern menyebutnya aksi terorisme ekstremis sayap kanan. //
NZ menyatakan hari berkabung nasional.

**BAB · MENGAKU BERSALAH — Seumur hidup tanpa parole.**

Tarrant mengaku bersalah atas 51 pembunuhan dan 40 percobaan pembunuhan. //
Hakim menjatuhkan seumur hidup tanpa parole — yang pertama dalam sejarah hukum NZ. //
Ia tidak akan pernah mengajukan pembebasan bersyarat di depan dewan parole.

**BAB · KOMISI KEBENARAN — Royal Commission bicara.**

Laporan Royal Commission menyatakan agensi mengabaikan ancaman supremasi kulit putih di internet. //
Banyak mata menuntut reformasi pengawasan ekstremisme daring NZ. //
Keluarga korban menuntut pengakuan sistemik itu ditindaklanjuti.

**BAB · ‘KINDNESS’ — Selandia Baru mengingat.**

Perdana Menteri Ardern memeluk komunitas Muslim korban dalam kunjungan — ikon ‘kindness’ nasional. //
Masjid-masjid itu dibangun kembali dan dibuka dengan pagar kenangan. //
51 nama dibacakan tiap 15 Maret di Christchurch.

**VONIS/JAWABAN — Seumur hidup tanpa parole — yang pertama di NZ.**

Brenton Tarrant mengaku bersalah atas 51 pembunuhan (2020). //
Ia adalah terpidana pertama Selandia Baru yang dijatuhi seumur hidup tanpa kemungkinan parole. //
Laporan Royal Commission menyimpulkan kegagalan pengawasan keamanan terhadap ancaman daring.

**SESUDAHNYA — 51 nama, tiap 15 Maret.**

Masjid Al Noor & Linwood dibuka kembali dengan monumen kecil untuk korban. //
NZ mengkriminalkan penyebaran video & manifesto penyerang tersebut. //
Komunitas Muslim Christchurch mendirikan program ‘kindness’ lintas iman tahunan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Brenton Tarrant
- 51 korban Christchurch
- Masjid Al Noor, Christchurch
- Pengadilan Tinggi Christchurch
- Laporan Royal Commission (2020)
- Larangan video serangan (NZ)
- NZ
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
