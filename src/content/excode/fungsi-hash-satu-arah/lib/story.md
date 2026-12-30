# Fungsi Hash — Sidik Jari Digital Satu Arah

Fungsi hash kriptografis (mis. SHA-256 pada keluarga SHA-2, standar federal sejak 2001) memetakan data berukuran sembarang menjadi keluaran berukuran tetap dengan sifat: mudah dihitung maju, sangat sulit dibalik, dan perubahan kecil pada input menghasilkan keluaran yang tampak acak total (avalanche effect). Fungsinya menopang pemeriksaan integritas, penyimpanan kata sandi terhash (dengan salt dan fungsi lambat), dan rantai blok blockchain.

Hook: Dari satu huruf sampai novel, hash selalu menghasilkan sidik jari tetap. Ubah satu bit saja pada input, sidik jarinya berubah total. Dan mundur dari sidik jari ke isi aslinya, secara komputasi, hampir mustahil. Itulah satu arahnya.

Status: SHA-256 distandardisasi sebagai bagian FIPS 180-2 pada 2002 (rancangan 2001); keamanan praktis hash bergantung pada algoritma dan cara pemakaiannya.

Peringatan konten: Konten edukasi kriptografi hash. Hash dijelaskan sebagai sidik jari data, bukan alat menyembunyikan identitas pelanggar hukum.

### 02. BAB · APAPUN MASUK, TETAP PENDEK KELUAR — Novel dan huruf sama panjang. — Ukuran tetap

**Narasi VO**

Masukkan satu karakter atau seluruh novel ke SHA-256.
Keluaran keduanya tetap 256 bit — tepatnya 64 karakter heksadesimal.
Sidik jari digital itu ukurannya tidak peduli seberapa besar isinya.

**Arahan visual**



### 03. BAB · UBAH SATU BIT, BERUBAH TOTAL — Efek salju kriptografis. — Avalanche effect

**Narasi VO**

Ubah satu huruf pada data dan sidik jarinya berubah hampir seluruhnya.
Tidak ada jejak kemiripan yang tersisa untuk ditebak.
Karakteristik inilah yang membuat hash sangat baik untuk deteksi manipulasi.

**Arahan visual**



### 04. BAB · MUDAH MAJU, MUSTAHIL MUNDUR — Sidik jari tanpa jari. — Satu arah komputasi

**Narasi VO**

Menghitung hash dari data adalah operasi cepat.
Mencari data asal dari hash-nya adalah pekerjaan komputasi raksasa.
Asimetri itulah inti keamanan yang dibangun di atasnya.

**Arahan visual**



### 05. BAB · DI MANA-MANA TANPA TERLIHAT — Di balik layar verifikasi. — Integritas dan kata sandi

**Narasi VO**

Pengunduhan memeriksa hash untuk memastikan file utuh dan asli.
Sistem menyimpan hash kata sandi, bukan kata sandi itu sendiri.
Blockchain merantai blok-bloknya dengan hash juga.

**Arahan visual**



### 06. VONIS/JAWABAN — Sidik jari yang tidak bisa dibuat jarinya. — Kriptografi

**Narasi VO**

Hash mengubah apa pun menjadi sidik tetap 256 bit yang sensitif total dan satu arah.
Integritas digital modern bertumpu pada ketidakmampuan mesin untuk mundur.

**Arahan visual**



### 07. SESUDAHNYA — Algoritma lama diteliti terus. — Kriptografi

**Narasi VO**

SHA-1 yang lebih tua perlahan ditinggalkan karena kelemahannya ditemukan.
Sidik jari digital pun punya masa pensiun.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Cryptographic hash function (ensiklopedia)
  https://en.wikipedia.org/wiki/Cryptographic_hash_function
- **Wikipedia EN** — SHA-2 (ensiklopedia)
  https://en.wikipedia.org/wiki/SHA-2
- **NIST** — FIPS 180-2 — NIST (resmi)
  https://www.nist.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±80 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±19 dtk — PROLOG — Hook
- ±12 dtk — BAB · APAPUN MASUK, TETAP PENDEK KELUAR — Novel dan huruf sama panjang.
- ±12 dtk — BAB · UBAH SATU BIT, BERUBAH TOTAL — Efek salju kriptografis.
- ±10 dtk — BAB · MUDAH MAJU, MUSTAHIL MUNDUR — Sidik jari tanpa jari.
- ±10 dtk — BAB · DI MANA-MANA TANPA TERLIHAT — Di balik layar verifikasi.
- ±10 dtk — VONIS/JAWABAN — Sidik jari yang tidak bisa dibuat jarinya.
- ±7 dtk — SESUDAHNYA — Algoritma lama diteliti terus.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dari satu huruf sampai novel, hash selalu menghasilkan sidik jari tetap. / Ubah satu bit saja pada input, sidik jarinya berubah total. / Dan mundur dari sidik jari ke isi aslinya, secara komputasi, hampir mustahil. / Itulah satu arahnya.

**BAB · APAPUN MASUK, TETAP PENDEK KELUAR — Novel dan huruf sama panjang.**

Masukkan satu karakter atau seluruh novel ke SHA-256. //
Keluaran keduanya tetap 256 bit — tepatnya 64 karakter heksadesimal. //
Sidik jari digital itu ukurannya tidak peduli seberapa besar isinya.

**BAB · UBAH SATU BIT, BERUBAH TOTAL — Efek salju kriptografis.**

Ubah satu huruf pada data dan sidik jarinya berubah hampir seluruhnya. //
Tidak ada jejak kemiripan yang tersisa untuk ditebak. //
Karakteristik inilah yang membuat hash sangat baik untuk deteksi manipulasi.

**BAB · MUDAH MAJU, MUSTAHIL MUNDUR — Sidik jari tanpa jari.**

Menghitung hash dari data adalah operasi cepat. //
Mencari data asal dari hash-nya adalah pekerjaan komputasi raksasa. //
Asimetri itulah inti keamanan yang dibangun di atasnya.

**BAB · DI MANA-MANA TANPA TERLIHAT — Di balik layar verifikasi.**

Pengunduhan memeriksa hash untuk memastikan file utuh dan asli. //
Sistem menyimpan hash kata sandi, bukan kata sandi itu sendiri. //
Blockchain merantai blok-bloknya dengan hash juga.

**VONIS/JAWABAN — Sidik jari yang tidak bisa dibuat jarinya.**

Hash mengubah apa pun menjadi sidik tetap 256 bit yang sensitif total dan satu arah. //
Integritas digital modern bertumpu pada ketidakmampuan mesin untuk mundur.

**SESUDAHNYA — Algoritma lama diteliti terus.**

SHA-1 yang lebih tua perlahan ditinggalkan karena kelemahannya ditemukan. //
Sidik jari digital pun punya masa pensiun.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- SHA-256
- Avalanche effect
- Sistem verifikasi file
- Perubahan input mengubah total
- SHA
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
