# TED BUNDY — WAJAH TAMPAN YANG MEMBUNUH 30 PEREMPUAN
**Vertikal 9:16 | Durasi VO aktual ±152 detik (voice senja) | Status: historis**

## Ringkasan editorial

Theodore ‘Ted’ Bundy membunuh perempuan muda di Washington, Oregon, Utah, Colorado, Idaho, Vermont dan Florida antara 1974–1978. Ia kabur dua kali dari penjara Colorado (1977) dan menyerang Chi Omega (Universitas Florida State) pada 15 Jan 1978. Divonis mati tiga kali di Florida, ia dieksekusi 24 Januari 1989 — sehari sebelum ulang tahunnya yang ke-42 — setelah mengaku 30 pembunuhan.

Bundy divonis mati tiga kali oleh pengadilan Florida (1979–1980) dan dieksekusi di kursi listrik penjara Florida State Prison, 24 Januari 1989. Jumlah korban: ia mengaku 30 pembunuhan di 7 negara bagian sebelum eksekusi; angka resmi penyelidikan lebih tinggi dan diperdebatkan. Ia kabur dua kali dari tahanan (1977).

Peringatan konten: Pembunuhan berantai perempuan muda, termasuk nekrofilia yang dinarasikan ringkas.

Pertanyaan sentral yang dijawab narasi: Karen Sparks diserang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/ted-bundy/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Theodore Bundy** (tokoh · TERPIDANA MATI · DIEKSEKUSI 1989) — Pembunuh berantai lintas negara bagian; dieksekusi kursi listrik Florida. · foto: ada
- **Carol DaRonch** (tokoh · KORBAN SELAMAT · SAKSI KUNCI) — Lolos dari jebakan gips Bundy (Nov 1974) dan bersaksi di sidang Utah. · foto: belum tersedia (placeholder berlabel)
- **Elizabeth Kloepfer** (tokoh · PASANGAN · PELAPOR AWAL) — Kekasih Bundy yang berulang kali melaporkan kecurigaan ke polisi. · foto: belum tersedia (placeholder berlabel)
- **Lake Sammamish State Park, Washington** (tempat) — Lokasi penculikan terbuka Janice Ott & Denise Naslund (14 Juli 1974). · foto: ada
- **Florida State Prison, Starke** (tempat) — Penjara tempat Bundy dieksekusi 24 Januari 1989. · foto: ada
- **Gips & kruk palsu** (bukti) — Modus ‘tolong saya cedera’ yang dipakai di parkir dan kampus. · foto: ada
- **Kaki tangan bukti gigitan** (bukti) — Bukti odontologi yang memberatkan di sidang Chi Omega. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:07

**Narasi VO**

Ia berpura-pura cedera memakai gips dan meminta tolong mengangkat buku. Perempuan yang menolong tidak pernah pulang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Lake Sammamish State Park, Washington) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · SERANG PERTAMA — 4 Januari 1974 — 00:07–00:24

**Narasi VO**

4 Januari 1974, mahasiswi Karen Sparks diserang di kamar asramanya di Seattle dan selamat dengan cedera otak. Musim dingin itu, perempuan-perempuan muda mulai hilang di Pacific Northwest. Polisi belum tahu mereka mengejar satu orang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Karen Sparks diserang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · DANAU SAMMAMISH — 14 Juli 1974 — 00:24–00:41

**Narasi VO**

14 Juli 1974 di Lake Sammamish, Janice Ott dan Denise Naslund dikenalkan pada ‘Ted’ bertopang kruk. Keduanya hilang hari yang sama; jasad mereka ditemukan berminggu kemudian. Saksi mengingat nama itu: Ted.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua perempuan siang bolong.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · CAROL LOLOS — 15 November 1974 — 00:41–00:59

**Narasi VO**

15 November 1974, Carol DaRonch lolos dari mobil Bundy setelah diborgol sebelah tangan. Ia menjadi saksi kunci yang selamat — dan ingatannya mengantar penangkapan pertama Bundy. Nov 1974: Bundy ditahan di Utah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Satu yang selamat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · KABUR DUA KALI — 1977 — 00:59–01:16

**Narasi VO**

1977 Bundy kabur dua kali dari tahanan Colorado: lewat jendela perpustakaan, lalu plafon sel. Kabur kedua membawanya ke Florida dengan identitas palsu. Ia tiba di Tallahassee sebagai mahasiswa hukum palsu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dari perpustakaan & langit-langit.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · CHI OMEGA — 15 Januari 1978 — 01:16–01:35

**Narasi VO**

15 Januari 1978 dini hari, Bundy menyerang Chi Omega di Florida State University. Dua tewas (Margaret Bowman & Lisa Levy), dua luka berat. Ia menyerang lagi di rumah lain sejam kemudian. Bukti gigitan di tubuh korban menjadi pemberat di sidang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lima mahasiswi diserang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. BAB · KURSI LISTRIK — 24 Januari 1989 — 01:35–01:53

**Narasi VO**

Setelah tiga vonis mati, Bundy dieksekusi di kursi listrik Florida, 24 Januari 1989. Pagi itu ia mengaku 30 pembunuhan di tujuh negara bagian. Angka sebenarnya diyakini penyelidik lebih dari itu — dan tidak akan pernah pasti.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Eksekusi Bundy.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:53–02:14

**Narasi VO**

Bundy divonis mati tiga kali oleh pengadilan Florida (1979–1980). Ia dieksekusi di kursi listrik Florida State Prison pada 24 Januari 1989. Sebelum eksekusi ia mengaku 30 pembunuhan; perkiraan penyelidik lebih tinggi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:14–02:31

**Narasi VO**

Profil kriminal FBI modern dibentuk sebagian dari wawancara akhir Bundy dengan agen Bill Hagmaier. Nama para korban kini dibacakan aktivis sebagai pengingat bahwa predator bisa terlihat sopan. Chi Omega di Tallahassee memasang peringatan permanen untuk Bowman & Levy.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ted-bundy/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Profiling lahir dari sini.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi pembunuhan, kabur & eksekusi 1989. FBI — Profil FBI atas Ted Bundy. BBC News / AP — Eksekusi Bundy 24 Januari 1989.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi pembunuhan, kabur & eksekusi 1989 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Ted_Bundy
- **FBI** — Profil FBI atas Ted Bundy (resmi) · serial killer lintas negara bagian
  https://www.fbi.gov/
- **BBC News / AP** — Eksekusi Bundy 24 Januari 1989 (berita) · kursi listrik Florida
  https://www.bbc.com/news
- **Florida State University** — Serangan Chi Omega 15 Januari 1978 (resmi) · korban Bowman & Levy
  https://www.fsu.edu/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py ted-bundy` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/ted-bundy/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±128 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · SERANG PERTAMA — Karen Sparks diserang.
- ±14 dtk — BAB · DANAU SAMMAMISH — Dua perempuan siang bolong.
- ±14 dtk — BAB · CAROL LOLOS — Satu yang selamat.
- ±13 dtk — BAB · KABUR DUA KALI — Dari perpustakaan & langit-langit.
- ±18 dtk — BAB · CHI OMEGA — Lima mahasiswi diserang.
- ±16 dtk — BAB · KURSI LISTRIK — Eksekusi Bundy.
- ±14 dtk — VONIS/JAWABAN — Tiga hukuman mati. Satu eksekusi.
- ±17 dtk — SESUDAHNYA — Profiling lahir dari sini.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Ia berpura-pura cedera memakai gips dan meminta tolong mengangkat buku. / Perempuan yang menolong tidak pernah pulang.

**BAB · SERANG PERTAMA — Karen Sparks diserang.**

4 Januari 1974, mahasiswi Karen Sparks diserang di kamar asramanya di Seattle dan selamat dengan cedera otak. //
Musim dingin itu, perempuan-perempuan muda mulai hilang di Pacific Northwest. //
Polisi belum tahu mereka mengejar satu orang.

**BAB · DANAU SAMMAMISH — Dua perempuan siang bolong.**

14 Juli 1974 di Lake Sammamish, Janice Ott dan Denise Naslund dikenalkan pada ‘Ted’ bertopang kruk. //
Keduanya hilang hari yang sama; jasad mereka ditemukan berminggu kemudian. //
Saksi mengingat nama itu: Ted.

**BAB · CAROL LOLOS — Satu yang selamat.**

15 November 1974, Carol DaRonch lolos dari mobil Bundy setelah diborgol sebelah tangan. //
Ia menjadi saksi kunci yang selamat — dan ingatannya mengantar penangkapan pertama Bundy. //
Nov 1974: Bundy ditahan di Utah.

**BAB · KABUR DUA KALI — Dari perpustakaan & langit-langit.**

1977 Bundy kabur dua kali dari tahanan Colorado: lewat jendela perpustakaan, lalu plafon sel. //
Kabur kedua membawanya ke Florida dengan identitas palsu. //
Ia tiba di Tallahassee sebagai mahasiswa hukum palsu.

**BAB · CHI OMEGA — Lima mahasiswi diserang.**

15 Januari 1978 dini hari, Bundy menyerang Chi Omega di Florida State University. //
Dua tewas (Margaret Bowman & Lisa Levy), dua luka berat. / Ia menyerang lagi di rumah lain sejam kemudian. //
Bukti gigitan di tubuh korban menjadi pemberat di sidang.

**BAB · KURSI LISTRIK — Eksekusi Bundy.**

Setelah tiga vonis mati, Bundy dieksekusi di kursi listrik Florida, 24 Januari 1989. //
Pagi itu ia mengaku 30 pembunuhan di tujuh negara bagian. //
Angka sebenarnya diyakini penyelidik lebih dari itu — dan tidak akan pernah pasti.

**VONIS/JAWABAN — Tiga hukuman mati. Satu eksekusi.**

Bundy divonis mati tiga kali oleh pengadilan Florida (1979–1980). //
Ia dieksekusi di kursi listrik Florida State Prison pada 24 Januari 1989. //
Sebelum eksekusi ia mengaku 30 pembunuhan; perkiraan penyelidik lebih tinggi.

**SESUDAHNYA — Profiling lahir dari sini.**

Profil kriminal FBI modern dibentuk sebagian dari wawancara akhir Bundy dengan agen Bill Hagmaier. //
Nama para korban kini dibacakan aktivis sebagai pengingat bahwa predator bisa terlihat sopan. //
Chi Omega di Tallahassee memasang peringatan permanen untuk Bowman & Levy.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Theodore Bundy
- Carol DaRonch
- Elizabeth Kloepfer
- Lake Sammamish State Park, Washington
- Florida State Prison, Starke
- Gips & kruk palsu
- Kaki tangan bukti gigitan
- FBI
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
