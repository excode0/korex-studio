# Autofill Formulir Browser — Tanggal Lahir yang Terisi Sendiri

Autofill browser menyimpan data yang sering kau ketik ke formulir web — nama, alamat, nomor telepon, email, dan metode pembayaran — dalam penyimpanan terenkripsi di perangkatmu. Saat halaman formulir serupa terbuka lagi, browser menawarkan melengkapinya secara instan dari profil tersimpan itu dengan satu klik atau ketukan sidik jari. Kata sandi dan kartu pembayaran dijaga gerbang biometrik tambahan di banyak peramban modern, meskipun data profil biasa tetap dapat diisi otomatis tanpa perlindungan ekstra apa pun.

Hook: Formulir terisi sebelum mengetik. Autofill browser mengingat nama dan alamatmu agar formulir panjang selesai dalam sekejap.

Status: Penjelasan autofill umum Chrome, Safari, Firefox; perlindungan biometrik kartu dan sandi bervariasi per peramban dan sistem operasi.

Peringatan konten: Pembahasan privasi data formulir umum; meninjau profil tersimpan adalah langkah kebersihan yang dianjurkan.

### 02. BAB · KETIK SEKALI, INGAT SELAMANYA — Profil tersimpan lokal. — Data formulir

**Narasi VO**

Setiap kali kau mengisi nama, alamat, dan nomor telepon ke formulir web, browser menyimpan salinannya.
Data itu disimpan terenkripsi di perangkatmu sendiri sebagai profil autofill pribadi.
Kau tidak perlu mengetik ulang data yang sama untuk setiap formulir berikutnya yang ditemui.

**Arahan visual**



### 03. BAB · TAWARAN MELENGKAPI INSTAN — Formulir selesai sekejap. — Satu klik jadi

**Narasi VO**

Saat formulir dengan kolom serupa terbuka di situs lain, browser menawarkan mengisinya dari profilmu.
Satu klik atau ketukan mengisi semua kolom yang cocok secara serentak dalam sekejap mata.
Checkout yang semula dua menit menjadi hitungan detik berkat tawaran instan itu.

**Arahan visual**



### 04. BAB · KARTU DIJAGA BIOMETRIK — Sidik jari jadi gerbang. — Perlindungan ekstra

**Narasi VO**

Nomor kartu pembayaran yang disimpan autofill dijaga gerbang sidik jari atau wajah perangkat.
Tanpa verifikasi biometrik itu, kartu tersimpan tidak akan pernah ditawarkan untuk diisi.
Perlindungan berlapis ini memisahkan data kontak biasa dari data keuangan yang sensitif.

**Arahan visual**



### 05. BAB · PRIVASI PERLU DITINJAU — Bersihkan berkala. — Profil lama tertinggal

**Narasi VO**

Profil autofill yang lama dapat berisi alamat usang dan nomor yang sudah tidak terpakai lagi.
Data itu dapat diisi browser ke formulir yang kurang tepat bila tidak pernah ditinjau pemiliknya.
Panel pengaturan autofill adalah tempat membersihkan profil usang secara berkala.

**Arahan visual**



### 06. VONIS/JAWABAN — Ketik sekali untuk selamanya. — Peramban web

**Narasi VO**

Profil terenkripsi lokal mengisi ulang formulir serupa dalam sekejap.
Kartu pembayaran dijaga biometrik di peramban modern.

**Arahan visual**



### 07. SESUDAHNYA — Kenyamanan yang perlu dirawat. — Privasi browser

**Narasi VO**

Data tersimpan yang usang mengisi formulir dengan informasi basi bila dibiarkan.
Membersihkan profil berkala menjaga autofill tetap membantu.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Autofill (ensiklopedia)
  https://en.wikipedia.org/wiki/Autofill
- **Google Support** — Chrome autofill docs (resmi)
  https://support.google.com/
- **Apple Support** — Safari autofill privacy — Apple (resmi)
  https://support.apple.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±87 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±17 dtk — BAB · KETIK SEKALI, INGAT SELAMANYA — Profil tersimpan lokal.
- ±17 dtk — BAB · TAWARAN MELENGKAPI INSTAN — Formulir selesai sekejap.
- ±15 dtk — BAB · KARTU DIJAGA BIOMETRIK — Sidik jari jadi gerbang.
- ±17 dtk — BAB · PRIVASI PERLU DITINJAU — Bersihkan berkala.
- ±7 dtk — VONIS/JAWABAN — Ketik sekali untuk selamanya.
- ±7 dtk — SESUDAHNYA — Kenyamanan yang perlu dirawat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Formulir terisi sebelum mengetik. / Autofill browser mengingat nama dan alamatmu agar formulir panjang selesai dalam sekejap.

**BAB · KETIK SEKALI, INGAT SELAMANYA — Profil tersimpan lokal.**

Setiap kali kau mengisi nama, alamat, dan nomor telepon ke formulir web, browser menyimpan salinannya. //
Data itu disimpan terenkripsi di perangkatmu sendiri sebagai profil autofill pribadi. //
Kau tidak perlu mengetik ulang data yang sama untuk setiap formulir berikutnya yang ditemui.

**BAB · TAWARAN MELENGKAPI INSTAN — Formulir selesai sekejap.**

Saat formulir dengan kolom serupa terbuka di situs lain, browser menawarkan mengisinya dari profilmu. //
Satu klik atau ketukan mengisi semua kolom yang cocok secara serentak dalam sekejap mata. //
Checkout yang semula dua menit menjadi hitungan detik berkat tawaran instan itu.

**BAB · KARTU DIJAGA BIOMETRIK — Sidik jari jadi gerbang.**

Nomor kartu pembayaran yang disimpan autofill dijaga gerbang sidik jari atau wajah perangkat. //
Tanpa verifikasi biometrik itu, kartu tersimpan tidak akan pernah ditawarkan untuk diisi. //
Perlindungan berlapis ini memisahkan data kontak biasa dari data keuangan yang sensitif.

**BAB · PRIVASI PERLU DITINJAU — Bersihkan berkala.**

Profil autofill yang lama dapat berisi alamat usang dan nomor yang sudah tidak terpakai lagi. //
Data itu dapat diisi browser ke formulir yang kurang tepat bila tidak pernah ditinjau pemiliknya. //
Panel pengaturan autofill adalah tempat membersihkan profil usang secara berkala.

**VONIS/JAWABAN — Ketik sekali untuk selamanya.**

Profil terenkripsi lokal mengisi ulang formulir serupa dalam sekejap. //
Kartu pembayaran dijaga biometrik di peramban modern.

**SESUDAHNYA — Kenyamanan yang perlu dirawat.**

Data tersimpan yang usang mengisi formulir dengan informasi basi bila dibiarkan. //
Membersihkan profil berkala menjaga autofill tetap membantu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Profil autofill tersimpan
- Gerbang biometrik kartu
- Halaman checkout web
- Pengaturan profil autofill
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
