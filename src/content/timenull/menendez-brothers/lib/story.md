# MENENDEZ — ANAK KAYA YANG MEMBUNUH ORANG TUANYA
**Vertikal 9:16 | Durasi VO aktual ±135 detik (voice senja) | Status: berjalan**

## Ringkasan editorial

Lyle (21) dan Erik (18) Menendez membunuh kedua orang tuanya di rumah Beverly Hills pada 20 Agustus 1989 (senapan, ruang TV). Mereka divonis seumur hidup tanpa parole (1996) setelah dua sidang besar. Pembelaan mereka — pelecehan seksual bertahun-tahun oleh ayah — menjadi perdebatan ulang 2020-an. Mei 2025 hakim mengabulkan resentencing menjadi 50-ke-seumur-hidup, membuka peluang parole yang kini berjalan. Keduanya belum bebas.

Lyle & Erik Menendez divonis seumur hidup tanpa parole (1996). Pada Mei 2025 hakim LA mem-resentence keduanya menjadi 50-tahun-hingga-seumur-hidup (dengan parole eligibility) — proses parole berjalan sesudahnya. Pembelaan pelecehan seksual ayah menjadi inti perdebatan ulang; jaksa & sebagian keluarga mengevaluasi ulang bukti. Forum ini mencatat status parole berjalan, bukan bebas.

Peringatan konten: Pembunuhan orang tua & tuduhan pelecehan seksual dalam keluarga.

Pertanyaan sentral yang dijawab narasi: Dua orang tua tewas. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/menendez-brothers/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Lyle Menendez** (tokoh · TERPIDANA · RESENTENCING 2025) — Anak sulung; divonis seumur hidup 1996, resentenced 2025. · foto: ada
- **Erik Menendez** (tokoh · TERPIDANA · RESENTENCING 2025) — Anak bungsu; divonis bersama Lyle, kini dalam proses parole. · foto: ada
- **José Menendez** (tokoh · KORBAN · AYAH) — Eksekutif rekaman; tewas 1989 di rumah Beverly Hills. · foto: belum tersedia (placeholder berlabel)
- **Beverly Hills, California** (tempat) — Rumah keluarga Menendez — lokasi pembunuhan 20 Agu 1989. · foto: ada
- **Pengadilan Los Angeles** (tempat) — Tempat vonis 1996 dan resentencing Mei 2025. · foto: ada
- **Rekaman 911 Erik** (bukti) — Panggilan ‘orang tua saya tertembak’ yang menjadi kontroversi. · foto: belum tersedia (placeholder berlabel)
- **Putusan resentencing Mei 2025** (bukti) — Penetapan ulang 50-ke-seumur-hidup membuka parole. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:14

**Narasi VO**

20 Agustus 1989, José & Kitty Menendez tewas ditembak di rumah Beverly Hills mereka. Putra-putranya memanggil 911 — dan seluruh Amerika bertanya: siapa yang menembak?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Beverly Hills, California) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · RUMAH ITU — 20 Agustus 1989 — 00:14–00:33

**Narasi VO**

20 Agustus 1989, José & Kitty Menendez ditembak mati di ruang TV rumah mereka di Beverly Hills. Lyle & Erik memanggil polisi mengaku menemukan orang tua mereka setelah pulang dari bioskop. Seluruh Hollywood mengikuti penyelidikan anak-anak kaya itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua orang tua tewas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · DITANGKAP & SIDANG PERTAMA — 1990 – 1993 — 00:33–00:49

**Narasi VO**

1990 kedua bersaudara ditangkap. Erik mengaku secara rahasia ke psikolognya. Sidang pertama: pembelaan pelecehan seksual ayah bersaudara selama bertahun-tahun. Juri buntu — sidang ulang diperintahkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Ayah yang dituduh.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · SEUMUR HIDUP TANPA PAROLE — 1996 — 00:49–01:04

**Narasi VO**

1996 juri kedua memvonis keduanya bersalah pembunuhan tingkat pertama. Hakim menjatuhkan seumur hidup tanpa kemungkinan parole. Keduanya masuk penjara seumur hidup usia belasan/20-an.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis kedua.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · CERITA DIBUKA LAGI — 2020-an — 01:04–01:20

**Narasi VO**

Film dokumenter dan kesaksian kerabat soal pelecehan menghidupkan kembali kasus ini di budaya populer. Jaksa LA mengevaluasi ulang bukti selama bertahun-tahun. Keluarga korban terbelah: sebagian mendukung pembebasan, sebagian menolak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dokumenter & kesaksian baru.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · RESENTENCE — Mei 2025 — 01:20–01:36

**Narasi VO**

Mei 2025 hakim LA mengabulkan resentencing: 50-tahun-hingga-seumur-hidup bagi keduanya. Artinya keduanya memenuhi syarat untuk sidang parole — bukan bebas otomatis. Hingga kini keduanya masih dalam tahanan menunggu proses parole.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 50 tahun — parole terbuka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:36–01:58

**Narasi VO**

Lyle & Erik Menendez divonis seumur hidup tanpa parole (1996) atas pembunuhan kedua orang tua. Mei 2025 hakim mem-resentence keduanya menjadi 50-tahun-hingga-seumur-hidup. Resentencing membuka eligibility parole — keduanya belum bebas dan proses parole berjalan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:58–02:14

**Narasi VO**

Keluarga korban terbelah soal apakah pelecehan yang diklaim mengubah rasa keadilan. Sidang parole mendatang akan menjadi panggung perdebatan baru soal penyesalan & bukti lama. Kasus ini tetap menjadi studi trauma, kekayaan, dan televisi pengadilan Amerika.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/menendez-brothers/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Dua jawaban pengadilan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi pembunuhan 1989, vonis 1996 & resentencing 2025. Wikipedia — Profil Lyle Menendez. Wikipedia — Profil Erik Menendez.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi pembunuhan 1989, vonis 1996 & resentencing 2025 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Menendez_brothers
- **Wikipedia** — Profil Lyle Menendez (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Lyle_Menendez
- **Wikipedia** — Profil Erik Menendez (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Erik_Menendez
- **AP News** — Resentencing Menendez Mei 2025 — LA Superior Court (berita) · 50-ke-seumur-hidup, parole eligibility
  https://apnews.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py menendez-brothers` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/menendez-brothers/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±106 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±17 dtk — BAB · RUMAH ITU — Dua orang tua tewas.
- ±11 dtk — BAB · DITANGKAP & SIDANG PERTAMA — Ayah yang dituduh.
- ±10 dtk — BAB · SEUMUR HIDUP TANPA PAROLE — Vonis kedua.
- ±13 dtk — BAB · CERITA DIBUKA LAGI — Dokumenter & kesaksian baru.
- ±13 dtk — BAB · RESENTENCE — 50 tahun — parole terbuka.
- ±15 dtk — VONIS/JAWABAN — 1996: seumur hidup. 2025: resentenced.
- ±16 dtk — SESUDAHNYA — Dua jawaban pengadilan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

20 Agustus 1989, José & Kitty Menendez tewas ditembak di rumah Beverly Hills mereka. / Putra-putranya memanggil 911 — dan seluruh Amerika bertanya: siapa yang menembak?

**BAB · RUMAH ITU — Dua orang tua tewas.**

20 Agustus 1989, José & Kitty Menendez ditembak mati di ruang TV rumah mereka di Beverly Hills. //
Lyle & Erik memanggil polisi mengaku menemukan orang tua mereka setelah pulang dari bioskop. //
Seluruh Hollywood mengikuti penyelidikan anak-anak kaya itu.

**BAB · DITANGKAP & SIDANG PERTAMA — Ayah yang dituduh.**

1990 kedua bersaudara ditangkap. / Erik mengaku secara rahasia ke psikolognya. //
Sidang pertama: pembelaan pelecehan seksual ayah bersaudara selama bertahun-tahun. //
Juri buntu — sidang ulang diperintahkan.

**BAB · SEUMUR HIDUP TANPA PAROLE — Vonis kedua.**

1996 juri kedua memvonis keduanya bersalah pembunuhan tingkat pertama. //
Hakim menjatuhkan seumur hidup tanpa kemungkinan parole. //
Keduanya masuk penjara seumur hidup usia belasan/20-an.

**BAB · CERITA DIBUKA LAGI — Dokumenter & kesaksian baru.**

Film dokumenter dan kesaksian kerabat soal pelecehan menghidupkan kembali kasus ini di budaya populer. //
Jaksa LA mengevaluasi ulang bukti selama bertahun-tahun. //
Keluarga korban terbelah: sebagian mendukung pembebasan, sebagian menolak.

**BAB · RESENTENCE — 50 tahun — parole terbuka.**

Mei 2025 hakim LA mengabulkan resentencing: 50-tahun-hingga-seumur-hidup bagi keduanya. //
Artinya keduanya memenuhi syarat untuk sidang parole — bukan bebas otomatis. //
Hingga kini keduanya masih dalam tahanan menunggu proses parole.

**VONIS/JAWABAN — 1996: seumur hidup. 2025: resentenced.**

Lyle & Erik Menendez divonis seumur hidup tanpa parole (1996) atas pembunuhan kedua orang tua. //
Mei 2025 hakim mem-resentence keduanya menjadi 50-tahun-hingga-seumur-hidup. //
Resentencing membuka eligibility parole — keduanya belum bebas dan proses parole berjalan.

**SESUDAHNYA — Dua jawaban pengadilan.**

Keluarga korban terbelah soal apakah pelecehan yang diklaim mengubah rasa keadilan. //
Sidang parole mendatang akan menjadi panggung perdebatan baru soal penyesalan & bukti lama. //
Kasus ini tetap menjadi studi trauma, kekayaan, dan televisi pengadilan Amerika.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Lyle Menendez
- Erik Menendez
- José Menendez
- Beverly Hills, California
- Pengadilan Los Angeles
- Rekaman 911 Erik
- Putusan resentencing Mei 2025
- LA
- TV
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
