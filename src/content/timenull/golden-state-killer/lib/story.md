# GOLDEN STATE KILLER — 44 TAHUN DIBURU, SATU NAMA TERUNGKAP
**Vertikal 9:16 | Durasi VO aktual ±131 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Antara 1976 dan 1986, Joseph DeAngelo — mantan polisi Exeter — memperkosa 50+ perempuan dan membunuh 13 orang di seluruh California, dikenal sebagai East Area Rapist lalu Original Night Stalker. April 2018 polisi mencocokkan DNA TKP dengan kerabat jauh di basis data genealogi GEDmatch dan mengidentifikasi DeAngelo. Ia mengaku bersalah 2020 dan divonis 11 seumur hidup berturut-turut tanpa parole.

Joseph James DeAngelo Jr. ditangkap 24 April 2018 lewat genealogi genetik (GEDmatch). Ia mengaku bersalah 2020 atas 13 pembunuhan dan divonis 11 seumur hidup berturut-turut tanpa parole di California (ditambah vonis Oregon). Daluwarsa pembunuhan telah lewat untuk sebagian kejahatan 1970-an; pengakuan adalah kunci putusan. Total kejahatan terdokumentasi: 13 pembunuhan, 50+ pemerkosaan, 120+ pembobolan.

Peringatan konten: Pemerkosaan & pembunuhan berantai. Dinarasikan ringkas berpusat pada korban & teknologi.

Pertanyaan sentral yang dijawab narasi: Sacramento dalam ketakutan. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/golden-state-killer/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Joseph James DeAngelo Jr.** (tokoh · TERPIDANA · 11 SEUMUR HIDUP) — ‘Golden State Killer’; mengaku bersalah 2020, seumur hidup tanpa parole. · foto: ada
- **13 korban tewas** (tokoh · KORBAN PEMBUNUHAN) — Termasuk Brian & Katie Maggiore dan pasangan bentrokan Goleta. · foto: belum tersedia (placeholder berlabel)
- **California (Sacramento–Goleta)** (tempat) — Koridor kejahatan lintas 1976–1986 di seluruh negara bagian. · foto: belum tersedia (placeholder berlabel)
- **Citrus Heights, California** (tempat) — Rumah DeAngelo tempat ia ditangkap 24 April 2018. · foto: belum tersedia (placeholder berlabel)
- **Silsilah DNA GEDmatch** (bukti) — Cocokan kerabat jauh yang membuka identitas DeAngelo (2018). · foto: ada
- **DNA TKP lama** (bukti) — Profil genetik dari bukti 1970–80-an yang diawetkan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

Selama 44 tahun California diburu bayangan berbalaclava. Pelakunya adalah mantan polisi. Ia ditangkap bukan oleh saksi — tetapi oleh silsilah DNA kerabat jauhnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Joseph James DeAngelo Jr.) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · SERANGAN PERTAMA — 18 Juni 1976 — 00:12–00:28

**Narasi VO**

18 Juni 1976, perempuan Sacramento mulai diserang pemerkosa bertopeng ski di rumahnya sendiri. Ia dikenal sebagai East Area Rapist — menelepon korban lagi sesudahnya untuk mengejek. Polisi membentuk satuan khusus.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Sacramento dalam ketakutan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · JADI PEMBUNUH — 1979 – 1986 — 00:28–00:50

**Narasi VO**

1979–1986 kejahatan berubah: pasangan dibunuh di rumahnya — Goleta, Ventura, Orange County. Modus memakai balaclava, sepatu besar, dan ransel berisi ikatan. 13 orang tewas; puluhan perempuan selamat dengan trauma seumur hidup.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Original Night Stalker.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · DINGIN 32 TAHUN — 1986 – 2018 — 00:50–01:06

**Narasi VO**

1986 kejahatan berhenti tiba-tiba. Kasus menjadi ‘dingin’ selama 32 tahun. DeAngelo hidup sebagai pensiunan mekanik truk di Citrus Heights. Tidak ada saksi yang mengenalnya — datanya yang mengenalnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kasus membeku.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · DNA KELUARGA — 24 April 2018 — 01:06–01:22

**Narasi VO**

Penyidik mengunggah DNA TKP ke basis data genealogi publik GEDmatch. Cocokan kerabat jauh membuka silsilah keluarga — mengarah ke satu pohon keluarga: DeAngelo. 24 April 2018 ia ditangkap di depan rumahnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kerabat jauh menyerahkan nama.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · MENGAKU — Juni 2020 — 01:22–01:40

**Narasi VO**

DeAngelo mengaku bersalah atas 13 pembunuhan dalam plea 2020. Hakim menjatuhkan 11 seumur hidup berturut-turut di California tanpa parole (plus satu vonis Oregon). Para korban yang selamat bersaksi di ruang sidang — 44 tahun kemudian.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 11 seumur hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:40–01:57

**Narasi VO**

Joseph DeAngelo mengaku bersalah atas 13 pembunuhan (2020). Ia divonis 11 seumur hidup berturut-turut di California tanpa kemungkinan parole. Identifikasinya lewat genealogi genetik mengubah hukum acara kasus dingin di seluruh dunia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:57–02:11

**Narasi VO**

Penyidik di AS dan Eropa meniru metode silsilah DNA untuk ratusan kasus dingin lain. Para korban selamat mendirikan jaringan pendukung Golden State Killer. Mantan polisi itu kini tua di penjara — diburu datanya sendiri.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/golden-state-killer/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: DNA tidak lupa.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi GSK, genealogi DNA & pengakuan 2020. FBI Sacramento — Penangkapan DeAngelo lewat GEDmatch (2018). BBC News — Pengakuan bersalah & vonis 11 seumur hidup (2020).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi GSK, genealogi DNA & pengakuan 2020 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Joseph_James_DeAngelo
- **FBI Sacramento** — Penangkapan DeAngelo lewat GEDmatch (2018) (resmi) · silsilah genetik
  https://www.fbi.gov/
- **BBC News** — Pengakuan bersalah & vonis 11 seumur hidup (2020) (berita) · plea deal California
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py golden-state-killer` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/golden-state-killer/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±108 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±13 dtk — BAB · SERANGAN PERTAMA — Sacramento dalam ketakutan.
- ±14 dtk — BAB · JADI PEMBUNUH — Original Night Stalker.
- ±12 dtk — BAB · DINGIN 32 TAHUN — Kasus membeku.
- ±14 dtk — BAB · DNA KELUARGA — Kerabat jauh menyerahkan nama.
- ±16 dtk — BAB · MENGAKU — 11 seumur hidup.
- ±14 dtk — VONIS/JAWABAN — 11 seumur hidup tanpa parole.
- ±15 dtk — SESUDAHNYA — DNA tidak lupa.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Selama 44 tahun California diburu bayangan berbalaclava. / Pelakunya adalah mantan polisi. / Ia ditangkap bukan oleh saksi — tetapi oleh silsilah DNA kerabat jauhnya.

**BAB · SERANGAN PERTAMA — Sacramento dalam ketakutan.**

18 Juni 1976, perempuan Sacramento mulai diserang pemerkosa bertopeng ski di rumahnya sendiri. //
Ia dikenal sebagai East Area Rapist — menelepon korban lagi sesudahnya untuk mengejek. //
Polisi membentuk satuan khusus.

**BAB · JADI PEMBUNUH — Original Night Stalker.**

1979–1986 kejahatan berubah: pasangan dibunuh di rumahnya — Goleta, Ventura, Orange County. //
Modus memakai balaclava, sepatu besar, dan ransel berisi ikatan. //
13 orang tewas; puluhan perempuan selamat dengan trauma seumur hidup.

**BAB · DINGIN 32 TAHUN — Kasus membeku.**

1986 kejahatan berhenti tiba-tiba. / Kasus menjadi ‘dingin’ selama 32 tahun. //
DeAngelo hidup sebagai pensiunan mekanik truk di Citrus Heights. //
Tidak ada saksi yang mengenalnya — datanya yang mengenalnya.

**BAB · DNA KELUARGA — Kerabat jauh menyerahkan nama.**

Penyidik mengunggah DNA TKP ke basis data genealogi publik GEDmatch. //
Cocokan kerabat jauh membuka silsilah keluarga — mengarah ke satu pohon keluarga: DeAngelo. //
24 April 2018 ia ditangkap di depan rumahnya.

**BAB · MENGAKU — 11 seumur hidup.**

DeAngelo mengaku bersalah atas 13 pembunuhan dalam plea 2020. //
Hakim menjatuhkan 11 seumur hidup berturut-turut di California tanpa parole (plus satu vonis Oregon). //
Para korban yang selamat bersaksi di ruang sidang — 44 tahun kemudian.

**VONIS/JAWABAN — 11 seumur hidup tanpa parole.**

Joseph DeAngelo mengaku bersalah atas 13 pembunuhan (2020). //
Ia divonis 11 seumur hidup berturut-turut di California tanpa kemungkinan parole. //
Identifikasinya lewat genealogi genetik mengubah hukum acara kasus dingin di seluruh dunia.

**SESUDAHNYA — DNA tidak lupa.**

Penyidik di AS dan Eropa meniru metode silsilah DNA untuk ratusan kasus dingin lain. //
Para korban selamat mendirikan jaringan pendukung Golden State Killer. //
Mantan polisi itu kini tua di penjara — diburu datanya sendiri.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Joseph James DeAngelo Jr.
- 13 korban tewas
- California (Sacramento–Goleta)
- Citrus Heights, California
- Silsilah DNA GEDmatch
- DNA TKP lama
- AS
- DNA
- TKP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
