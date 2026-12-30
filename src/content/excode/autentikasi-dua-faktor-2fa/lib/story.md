# Autentikasi Dua Faktor — Kata Sandi Saja Tidak Cukup

Kata sandi yang bocor atau ditebak membuka akun begitu saja bila menjadi satu-satunya kunci. Autentikasi dua faktor (2FA) mewajibkan jenis bukti kedua yang berbeda: kode dari aplikasi authenticator atau kunci fisik yang kau miliki, atau sidik jari yang merupakan dirimu. Kode SMS adalah bentuk yang paling lemah karena nomor bisa dibajak, sedangkan aplikasi TOTP dan kunci keamanan perangkat keras jauh lebih tahan terhadap pencurian jarak jauh.

Hook: Kata sandi saja tidak cukup. Autentikasi dua faktor menambah bukti kedua yang berbeda jenis dari kata sandi.

Status: Penjelasan model 2FA umum; kekuatan tiap metode kedua berbeda dan SMS dinilai lemah oleh standar keamanan modern.

Peringatan konten: Pembahasan keamanan akun defensif; panduan umum bukan pengganti kebijakan keamanan organisasi.

### 02. BAB · SATU KUNCI MUDAH DICURI — Bocor bukan soal waktu. — Masalah kata sandi

**Narasi VO**

Kata sandi dipakai ulang dan dicuri dari kebocoran basis data setiap tahun dalam skala besar.
Penyerang yang memegang kata sandimu dapat masuk dari mana pun tanpa hambatan berarti.
Satu jenis bukti saja berarti satu kegagalan membuka seluruh akunmu.

**Arahan visual**



### 03. BAB · JENIS BUKTI BERBEDA — Tahu, milik, diri. — Dua faktor

**Narasi VO**

Faktor pertama adalah yang kau tahu: kata sandi atau PIN hafalanmu selama ini.
Faktor kedua adalah yang kau miliki: ponsel, kode authenticator, atau kunci keamanan fisik.
Ada juga faktor ketiga: yang merupakan dirimu, seperti sidik jari dan wajah.

**Arahan visual**



### 04. BAB · TIDAK SEMUA KODE SAMA — Nomor bisa dibajak. — SMS vs authenticator

**Narasi VO**

Kode melalui SMS dapat dicegat lewat pembajakan nomor ponsel yang dikenal sebagai SIM swap.
Aplikasi authenticator menghasilkan kode TOTP lokal yang berganti tiap 30 detik setempat.
Kunci keamanan perangkat keras bahkan menolak situs palsu secara kriptografis sejak awal.

**Arahan visual**



### 05. BAB · MENYALAKAN DI MANA BISA — Email dan bank dulu. — Kebiasaan akun

**Narasi VO**

Layanan email dan perbankan adalah titik awal paling penting untuk mengaktifkan dua faktor.
Authenticator lebih baik daripada SMS bila pilihan itu tersedia di akunmu.
Satu langkah pengaturan ini menutup sebagian besar serangan kata sandi curian.

**Arahan visual**



### 06. VONIS/JAWABAN — Kata sandi adalah faktor pertama. — Keamanan akun

**Narasi VO**

Bukti kedua dari jenis berbeda menutup celah kata sandi bocor.
Authenticator dan kunci fisik mengalahkan kode SMS.

**Arahan visual**



### 07. SESUDAHNYA — Satu kunci hilang, dua kunci selamat. — Akun digital

**Narasi VO**

Akun terpentingmu pantas mendapat gerbang kedua yang berbeda jenis.
Menyalakan 2FA adalah perbaikan keamanan tercepat bagi pengguna.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Multi-factor authentication (ensiklopedia)
  https://en.wikipedia.org/wiki/Multi-factor_authentication
- **Wikipedia EN** — Two-factor authentication (ensiklopedia)
  https://en.wikipedia.org/wiki/Two-factor_authentication
- **NIST** — NIST SP 800-63B digital identity (resmi)
  https://pages.nist.gov/800-63-3/sp800-63b.html


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±16 dtk — BAB · SATU KUNCI MUDAH DICURI — Bocor bukan soal waktu.
- ±16 dtk — BAB · JENIS BUKTI BERBEDA — Tahu, milik, diri.
- ±16 dtk — BAB · TIDAK SEMUA KODE SAMA — Nomor bisa dibajak.
- ±14 dtk — BAB · MENYALAKAN DI MANA BISA — Email dan bank dulu.
- ±7 dtk — VONIS/JAWABAN — Kata sandi adalah faktor pertama.
- ±7 dtk — SESUDAHNYA — Satu kunci hilang, dua kunci selamat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Kata sandi saja tidak cukup. / Autentikasi dua faktor menambah bukti kedua yang berbeda jenis dari kata sandi.

**BAB · SATU KUNCI MUDAH DICURI — Bocor bukan soal waktu.**

Kata sandi dipakai ulang dan dicuri dari kebocoran basis data setiap tahun dalam skala besar. //
Penyerang yang memegang kata sandimu dapat masuk dari mana pun tanpa hambatan berarti. //
Satu jenis bukti saja berarti satu kegagalan membuka seluruh akunmu.

**BAB · JENIS BUKTI BERBEDA — Tahu, milik, diri.**

Faktor pertama adalah yang kau tahu: kata sandi atau PIN hafalanmu selama ini. //
Faktor kedua adalah yang kau miliki: ponsel, kode authenticator, atau kunci keamanan fisik. //
Ada juga faktor ketiga: yang merupakan dirimu, seperti sidik jari dan wajah.

**BAB · TIDAK SEMUA KODE SAMA — Nomor bisa dibajak.**

Kode melalui SMS dapat dicegat lewat pembajakan nomor ponsel yang dikenal sebagai SIM swap. //
Aplikasi authenticator menghasilkan kode TOTP lokal yang berganti tiap 30 detik setempat. //
Kunci keamanan perangkat keras bahkan menolak situs palsu secara kriptografis sejak awal.

**BAB · MENYALAKAN DI MANA BISA — Email dan bank dulu.**

Layanan email dan perbankan adalah titik awal paling penting untuk mengaktifkan dua faktor. //
Authenticator lebih baik daripada SMS bila pilihan itu tersedia di akunmu. //
Satu langkah pengaturan ini menutup sebagian besar serangan kata sandi curian.

**VONIS/JAWABAN — Kata sandi adalah faktor pertama.**

Bukti kedua dari jenis berbeda menutup celah kata sandi bocor. //
Authenticator dan kunci fisik mengalahkan kode SMS.

**SESUDAHNYA — Satu kunci hilang, dua kunci selamat.**

Akun terpentingmu pantas mendapat gerbang kedua yang berbeda jenis. //
Menyalakan 2FA adalah perbaikan keamanan tercepat bagi pengguna.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kode TOTP authenticator
- Kata sandi bocor
- Layar masuk akun
- Panduan 2FA NIST
- PIN
- SIM
- SMS
- TOTP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
