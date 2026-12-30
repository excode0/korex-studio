# Passkey — Kata Sandi yang Tak Bisa Dicuri dari Server

Passkey adalah kredensial berbasis WebAuthn/FIDO2 yang memakai kriptografi kunci publik: perangkat pengguna membuat pasangan kunci per situs, kunci privat tetap di perangkat (dibuka dengan biometrik atau PIN lokal), dan server hanya menyimpan kunci publik. Karena tidak ada rahasia bersama yang disimpan server, kebocoran basis data server tidak membocorkan kredensial pengguna, dan phishing ditolak karena respons kripto terikat pada origin situs yang sebenarnya.

Hook: Tidak ada kata sandi untuk dicuri. Passkey menyimpan kunci privat di perangkatmu; server hanya menyimpan kunci publik yang tak berguna tanpa sidik jarimu.

Status: WebAuthn distandardisasi W3C pada 2019 dan passkey menjadi fitur platform utama sejak 2022; dukungan tiap layanan bervariasi.

Peringatan konten: Konten edukasi autentikasi. Passkey dijelaskan sebagai kriptografi kunci publik untuk login sah pengguna sendiri.

### 02. BAB · TIDAK ADA YANG DICURI SERVER — Rahasia tinggal di rumah. — Kunci publik saja

**Narasi VO**

Saat kamu membuat passkey, perangkatmu membuat pasangan kunci khusus untuk situs itu.
Kunci privat tetap di perangkat dan hanya terbuka dengan sidik jari atau wajahmu.
Server hanya menyimpan kunci publik — yang tidak berguna dicuri orang lain.

**Arahan visual**



### 03. BAB · PHISHING GAGAL STRUKTUR — Situs palsu ditolak. — Terikat origin

**Narasi VO**

Respons passkey terikat pada alamat situs yang sebenarnya tempat ia dibuat.
Situs tiruan dengan alamat mirip menerima jawaban untuk origin yang salah.
Karena itu trik halaman login palsu runtuh secara matematika.

**Arahan visual**



### 04. BAB · 2019 STANDAR, 2022 MASSAL — Dari spesifikasi ke saku. — WebAuthn ke passkey

**Narasi VO**

WebAuthn distandardisasi W3C pada 2019 sebagai fondasi passkey.
Sejak 2022 platform besar merilis passkey sinkron untuk pengguna umum.
Kredensial tanpa kata sandi pun menjadi fitur bawaan ponsel modern.

**Arahan visual**



### 05. BAB · SIDIK JARI TIDAK PERNAH KELUAR — Membuka kunci, bukan dikirim. — Biometrik lokal

**Narasi VO**

Sidik jari atau wajahmu hanya membuka kunci privat di perangkat secara lokal.
Data biometrik itu tidak pernah dikirim ke server situs.
Yang menyeberang jaringan hanyalah bukti kriptografis sesaat.

**Arahan visual**



### 06. VONIS/JAWABAN — Server tidak punya rahasiamu untuk dicuri. — Autentikasi Modern

**Narasi VO**

Passkey menyimpan kunci publik di server dan kunci privat di perangkatmu.
Phishing runtuh karena respons terikat origin situs yang sebenarnya.

**Arahan visual**



### 07. SESUDAHNYA — Kata sandi perlahan mundur. — Keamanan Akun

**Narasi VO**

Layanan besar kini menawarkan passkey sebagai metode utama masuk akun.
Kebocoran basis data kehilangan bahan bakarnya yang paling berharga.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Passkey (ensiklopedia)
  https://en.wikipedia.org/wiki/Passkey
- **W3C** — WebAuthn — W3C Recommendation (resmi)
  https://www.w3.org/TR/webauthn-2/
- **FIDO Alliance** — FIDO Alliance — Passkeys (resmi)
  https://fidoalliance.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±78 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±15 dtk — BAB · TIDAK ADA YANG DICURI SERVER — Rahasia tinggal di rumah.
- ±13 dtk — BAB · PHISHING GAGAL STRUKTUR — Situs palsu ditolak.
- ±12 dtk — BAB · 2019 STANDAR, 2022 MASSAL — Dari spesifikasi ke saku.
- ±12 dtk — BAB · SIDIK JARI TIDAK PERNAH KELUAR — Membuka kunci, bukan dikirim.
- ±8 dtk — VONIS/JAWABAN — Server tidak punya rahasiamu untuk dicuri.
- ±8 dtk — SESUDAHNYA — Kata sandi perlahan mundur.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Tidak ada kata sandi untuk dicuri. / Passkey menyimpan kunci privat di perangkatmu; server hanya menyimpan kunci publik yang tak berguna tanpa sidik jarimu.

**BAB · TIDAK ADA YANG DICURI SERVER — Rahasia tinggal di rumah.**

Saat kamu membuat passkey, perangkatmu membuat pasangan kunci khusus untuk situs itu. //
Kunci privat tetap di perangkat dan hanya terbuka dengan sidik jari atau wajahmu. //
Server hanya menyimpan kunci publik — yang tidak berguna dicuri orang lain.

**BAB · PHISHING GAGAL STRUKTUR — Situs palsu ditolak.**

Respons passkey terikat pada alamat situs yang sebenarnya tempat ia dibuat. //
Situs tiruan dengan alamat mirip menerima jawaban untuk origin yang salah. //
Karena itu trik halaman login palsu runtuh secara matematika.

**BAB · 2019 STANDAR, 2022 MASSAL — Dari spesifikasi ke saku.**

WebAuthn distandardisasi W3C pada 2019 sebagai fondasi passkey. //
Sejak 2022 platform besar merilis passkey sinkron untuk pengguna umum. //
Kredensial tanpa kata sandi pun menjadi fitur bawaan ponsel modern.

**BAB · SIDIK JARI TIDAK PERNAH KELUAR — Membuka kunci, bukan dikirim.**

Sidik jari atau wajahmu hanya membuka kunci privat di perangkat secara lokal. //
Data biometrik itu tidak pernah dikirim ke server situs. //
Yang menyeberang jaringan hanyalah bukti kriptografis sesaat.

**VONIS/JAWABAN — Server tidak punya rahasiamu untuk dicuri.**

Passkey menyimpan kunci publik di server dan kunci privat di perangkatmu. //
Phishing runtuh karena respons terikat origin situs yang sebenarnya.

**SESUDAHNYA — Kata sandi perlahan mundur.**

Layanan besar kini menawarkan passkey sebagai metode utama masuk akun. //
Kebocoran basis data kehilangan bahan bakarnya yang paling berharga.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Passkey (WebAuthn)
- Server penyimpan kunci publik
- Peramban dan ponsel
- Server tanpa rahasia
- W3C
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
