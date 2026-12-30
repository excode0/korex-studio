# Cara Kerja Pemblokir Iklan — Daftar Larangan untuk Peramban

Pemblokir iklan bekerja dengan filter lists: daftar aturan teks yang cocok dengan URL server iklan, pelacak, atau elemen halaman tertentu. Ekstensi mencocokkan setiap permintaan jaringan halaman terhadap daftar itu dan membatalkannya sebelum terunduh, atau menyembunyikan elemen yang sudah cocok dengan aturan kosmetik. Daftar komunitas seperti EasyList dipelihara ribuan sukarelawan; pemblokiran terjadi lokal di peramban sehingga halaman tidak perlu menunggu iklan yang tidak pernah datang.

Hook: Iklan hilang sebelum sempat tampil. Pemblokir iklan bekerja dengan daftar aturan yang melarang peramban meminta data iklan.

Status: Penjelasan model filter list umum (Adblock Plus, uBlock Origin); daftar komunitas utama dipelihara publik.

Peringatan konten: Pembahasan teknologi peramban umum; pemblokiran iklan untuk situs yang mengandalkan iklan adalah pilihan pengguna dengan konsekuensi ekosistemnya.

### 02. BAB · DAFTAR LARANGAN — Aturan pola URL. — Filter lists

**Narasi VO**

Inti pemblokir iklan adalah daftar teks berisi pola alamat server iklan dan pelacak yang dikenal.
Ratusan ribu aturan dalam daftar besar seperti EasyList dipelihara sukarelawan di seluruh dunia.
Daftar itu diperbarui rutin mengikuti server iklan baru yang muncul setiap minggu.

**Arahan visual**



### 03. BAB · COCOKKAN SEBELUM MINTA — Tidak sempat terunduh. — Keputusan lokal

**Narasi VO**

Setiap kali halaman meminta sesuatu, ekstensi mencocokkannya dengan daftar larangan dalam milidetik.
Permintaan yang cocok dibatalkan di dalam peramban sebelum meninggalkan perangkat pengguna.
Iklan tidak pernah terunduh, sehingga halaman lebih cepat dan lebih hemat data.

**Arahan visual**



### 04. BAB · SEMBUNYIKAN SISA KOSMETIK — Ruang kosong ditutup. — Aturan elemen

**Narasi VO**

Sebagian iklan datang dari server yang sama dengan isi halaman sehingga tidak bisa diblokir putus.
Aturan kosmetik menyembunyikan elemen halaman yang cocok dengan pola iklan yang dikenal.
Gabungan blokir jaringan dan sembunyi kosmetik membuat halaman bersih dari sisa iklan.

**Arahan visual**



### 05. BAB · PERANG PERMANEN — Daftar melawan deteksi. — Kucing dan tikus

**Narasi VO**

Ribuan situs mendeteksi pemblokir dan meminta pengguna mematikannya agar pendapatan iklan mengalir.
Daftar komunitas melawan balik dengan aturan baru untuk varian iklan yang menyamar.
Ekosistem iklan dan pemblokirnya adalah evolusi berpasangan yang tidak pernah selesai.

**Arahan visual**



### 06. VONIS/JAWABAN — Daftar larangan adalah otaknya. — Peramban web

**Narasi VO**

Filter lists sukarelawan memberi tahu peramban apa yang harus ditolak.
Pemblokiran lokal terjadi sebelum iklan sempat lahir di halaman.

**Arahan visual**



### 07. SESUDAHNYA — Halaman bersih adalah keputusan lokal. — Web terbuka

**Narasi VO**

Komunitas memelihara daftarnya untuk jutaan peramban setiap hari.
Pertarungan daftar dan deteksi terus berevolusi.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Adblock Plus (ensiklopedia)
  https://en.wikipedia.org/wiki/Adblock_Plus
- **Wikipedia EN** — uBlock Origin (ensiklopedia)
  https://en.wikipedia.org/wiki/UBlock_Origin
- **EasyList** — EasyList — resmi (resmi)
  https://easylist.to/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±82 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±17 dtk — BAB · DAFTAR LARANGAN — Aturan pola URL.
- ±14 dtk — BAB · COCOKKAN SEBELUM MINTA — Tidak sempat terunduh.
- ±16 dtk — BAB · SEMBUNYIKAN SISA KOSMETIK — Ruang kosong ditutup.
- ±14 dtk — BAB · PERANG PERMANEN — Daftar melawan deteksi.
- ±8 dtk — VONIS/JAWABAN — Daftar larangan adalah otaknya.
- ±6 dtk — SESUDAHNYA — Halaman bersih adalah keputusan lokal.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Iklan hilang sebelum sempat tampil. / Pemblokir iklan bekerja dengan daftar aturan yang melarang peramban meminta data iklan.

**BAB · DAFTAR LARANGAN — Aturan pola URL.**

Inti pemblokir iklan adalah daftar teks berisi pola alamat server iklan dan pelacak yang dikenal. //
Ratusan ribu aturan dalam daftar besar seperti EasyList dipelihara sukarelawan di seluruh dunia. //
Daftar itu diperbarui rutin mengikuti server iklan baru yang muncul setiap minggu.

**BAB · COCOKKAN SEBELUM MINTA — Tidak sempat terunduh.**

Setiap kali halaman meminta sesuatu, ekstensi mencocokkannya dengan daftar larangan dalam milidetik. //
Permintaan yang cocok dibatalkan di dalam peramban sebelum meninggalkan perangkat pengguna. //
Iklan tidak pernah terunduh, sehingga halaman lebih cepat dan lebih hemat data.

**BAB · SEMBUNYIKAN SISA KOSMETIK — Ruang kosong ditutup.**

Sebagian iklan datang dari server yang sama dengan isi halaman sehingga tidak bisa diblokir putus. //
Aturan kosmetik menyembunyikan elemen halaman yang cocok dengan pola iklan yang dikenal. //
Gabungan blokir jaringan dan sembunyi kosmetik membuat halaman bersih dari sisa iklan.

**BAB · PERANG PERMANEN — Daftar melawan deteksi.**

Ribuan situs mendeteksi pemblokir dan meminta pengguna mematikannya agar pendapatan iklan mengalir. //
Daftar komunitas melawan balik dengan aturan baru untuk varian iklan yang menyamar. //
Ekosistem iklan dan pemblokirnya adalah evolusi berpasangan yang tidak pernah selesai.

**VONIS/JAWABAN — Daftar larangan adalah otaknya.**

Filter lists sukarelawan memberi tahu peramban apa yang harus ditolak. //
Pemblokiran lokal terjadi sebelum iklan sempat lahir di halaman.

**SESUDAHNYA — Halaman bersih adalah keputusan lokal.**

Komunitas memelihara daftarnya untuk jutaan peramban setiap hari. //
Pertarungan daftar dan deteksi terus berevolusi.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Filter list komunitas
- Ekstensi pemblokir
- Halaman web pengguna
- EasyList
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
