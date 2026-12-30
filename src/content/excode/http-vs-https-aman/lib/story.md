# HTTP vs HTTPS — Huruf S yang Menjaga Rahasiamu

HTTPS adalah HTTP yang berjalan di atas TLS (Transport Layer Security). Sebelum data aplikasi dikirim, browser dan server melakukan handshake: memvalidasi sertifikat server yang diterbitkan certificate authority dan menyepakati kunci sesi simetris untuk mengenkripsi seluruh percakapan. HTTP polos (port 80) mengirim data sebagai teks terbuka; HTTPS default-nya port 443.

Hook: Huruf S di https:// itu kecil, tapi kerjanya besar. Ia berarti koneksi dienkripsi TLS sehingga orang di jaringan yang sama tidak bisa membaca isi pesanmu. Bedanya bukan soal kecepatan membuka halaman — bedanya soal siapa yang bisa mengintip di tengah jalan.

Status: Mekanisme TLS dan sertifikat adalah standar IETF; mayoritas situs web kini memakai HTTPS secara default.

Peringatan konten: Konten edukasi keamanan web. HTTPS dijelaskan sebagai enkripsi transport, bukan perlindungan mutlak dari semua ancaman.

### 02. BAB · HURUF S ITU KERJA — Enkripsi sepanjang jalan. — TLS di balik layar

**Narasi VO**

HTTPS menambahkan huruf S yang berarti Secure lewat protokol TLS.
Seluruh isi halaman, kata sandi, dan cookie dienkripsi dalam perjalanan.
Penyadap di Wi-Fi kopi hanya melihat kumpulan byte tak terbaca.

**Arahan visual**



### 03. BAB · JABAT TANGAN DULU — Kenalan sebelum bicara. — Handshake sertifikat

**Narasi VO**

Sebelum data mengalir, server menunjukkan sertifikat digitalnya.
Browser memvalidasi sertifikat itu ke certificate authority tepercaya.
Baru setelah identitas cocok, kunci sesi disepakati untuk enkripsi percakapan.

**Arahan visual**



### 04. BAB · HTTP POLOS TERBUKA — Semua bisa membaca. — Port 80

**Narasi VO**

HTTP asli mengirim permintaan dan respons sebagai teks terbuka.
Siapa pun di jalur jaringan dapat membaca dan bahkan mengubahnya.
Karena itu browser modern menandai situs HTTP dengan peringatan tidak aman.

**Arahan visual**



### 05. BAB · HAMPIR SEMUA KINI HTTPS — Web yang tersegel. — 443 sebagai default

**Narasi VO**

Sebagian besar lalu lintas web kini terenkripsi HTTPS.
Mesin pencari dan browser memberi keuntungan reputasi pada situs aman.
Huruf S yang dulu opsional kini menjadi syarat kepercayaan dasar.

**Arahan visual**



### 06. VONIS/JAWABAN — S berarti tersegel. — Web Publik

**Narasi VO**

TLS mengenkripsi percakapanmu dari ujung ke ujung setelah sertifikat divalidasi.
HTTP polos mengirim surat terbuka; HTTPS mengirim amplop tertutup.

**Arahan visual**



### 07. SESUDAHNYA — TLS 1.3 makin cepat. — Standar Web

**Narasi VO**

Versi TLS 1.3 memangkas langkah handshake dan memperbaiki keamanan default.
Gembok kecil di browser itu kini menopang hampir seluruh web.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — HTTPS (ensiklopedia)
  https://en.wikipedia.org/wiki/HTTPS
- **IETF** — RFC 8446 — TLS 1.3 (resmi)
  https://www.rfc-editor.org/rfc/rfc8446.txt
- **Wikipedia EN** — Transport Layer Security (ensiklopedia)
  https://en.wikipedia.org/wiki/Transport_Layer_Security


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±79 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±12 dtk — BAB · HURUF S ITU KERJA — Enkripsi sepanjang jalan.
- ±10 dtk — BAB · JABAT TANGAN DULU — Kenalan sebelum bicara.
- ±12 dtk — BAB · HTTP POLOS TERBUKA — Semua bisa membaca.
- ±12 dtk — BAB · HAMPIR SEMUA KINI HTTPS — Web yang tersegel.
- ±8 dtk — VONIS/JAWABAN — S berarti tersegel.
- ±8 dtk — SESUDAHNYA — TLS 1.3 makin cepat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Huruf S di https:// itu kecil, tapi kerjanya besar. / Ia berarti koneksi dienkripsi TLS sehingga orang di jaringan yang sama tidak bisa membaca isi pesanmu. / Bedanya bukan soal kecepatan membuka halaman — bedanya soal siapa yang bisa mengintip di tengah jalan.

**BAB · HURUF S ITU KERJA — Enkripsi sepanjang jalan.**

HTTPS menambahkan huruf S yang berarti Secure lewat protokol TLS. //
Seluruh isi halaman, kata sandi, dan cookie dienkripsi dalam perjalanan. //
Penyadap di Wi-Fi kopi hanya melihat kumpulan byte tak terbaca.

**BAB · JABAT TANGAN DULU — Kenalan sebelum bicara.**

Sebelum data mengalir, server menunjukkan sertifikat digitalnya. //
Browser memvalidasi sertifikat itu ke certificate authority tepercaya. //
Baru setelah identitas cocok, kunci sesi disepakati untuk enkripsi percakapan.

**BAB · HTTP POLOS TERBUKA — Semua bisa membaca.**

HTTP asli mengirim permintaan dan respons sebagai teks terbuka. //
Siapa pun di jalur jaringan dapat membaca dan bahkan mengubahnya. //
Karena itu browser modern menandai situs HTTP dengan peringatan tidak aman.

**BAB · HAMPIR SEMUA KINI HTTPS — Web yang tersegel.**

Sebagian besar lalu lintas web kini terenkripsi HTTPS. //
Mesin pencari dan browser memberi keuntungan reputasi pada situs aman. //
Huruf S yang dulu opsional kini menjadi syarat kepercayaan dasar.

**VONIS/JAWABAN — S berarti tersegel.**

TLS mengenkripsi percakapanmu dari ujung ke ujung setelah sertifikat divalidasi. //
HTTP polos mengirim surat terbuka; HTTPS mengirim amplop tertutup.

**SESUDAHNYA — TLS 1.3 makin cepat.**

Versi TLS 1.3 memangkas langkah handshake dan memperbaiki keamanan default. //
Gembok kecil di browser itu kini menopang hampir seluruh web.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- TLS handshake
- Certificate authority
- Port 443 vs 80
- Gembok browser
- HTTP
- HTTPS
- TLS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
