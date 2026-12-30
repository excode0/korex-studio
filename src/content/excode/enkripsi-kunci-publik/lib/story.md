# Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka

Kriptografi kunci publik (diperkenalkan konsepnya Diffie–Hellman 1976 dan diwujudkan sebagai RSA oleh Rivest, Shamir, dan Adleman 1977) memakai pasangan kunci matematis: kunci publik boleh dibagikan ke siapa pun untuk mengenkripsi, sedangkan kunci privat tetap rahasia untuk mendekripsi. Pasangan asimetris inilah yang memungkinkan komunikasi aman dan tanda tangan digital tanpa pernah berbagi rahasia terlebih dahulu.

Hook: Ada jenis brankas yang siapa pun bisa menguncinya, tapi hanya pemiliknya yang bisa membuka. Itulah kunci publik: kotak surat tertutup yang menggantung di depan rumahmu. Siapa pun bisa mengirim surat terkunci ke dalamnya — hanya kuncinya yang membuka isinya.

Status: Tanggal konsep 1976 dan RSA 1977 adalah tonggak yangmapan; keamanan praktis bergantung implementasi dan manajemen kunci.

Peringatan konten: Konten edukasi kriptografi publik. Kunci publik dijelaskan sebagai konsep matematika terbuka, bukan panduan penyembunyian aktivitas ilegal.

### 02. BAB · KOTAK SURAT TERTUTUP — Hanya pemilik membuka. — Siapa pun bisa mengunci

**Narasi VO**

Bayangkan kotak surat logam dengan slot di depan rumah.
Siapa pun bisa memasukkan amplop terkunci lewat slot itu.
Hanya pemilik dengan kunci yang bisa mengambil dan membacanya.

**Arahan visual**



### 03. BAB · 1976 KONSEP, 1977 WUJUD — Berbagi tanpa berbagi rahasia. — Diffie–Hellman dan RSA

**Narasi VO**

Pada 1976 Diffie dan Hellman menguraikan gagasan kunci publik.
Setahun kemudian RSA mewujudkan sistem praktis pertamanya.
Untuk pertama kalinya, orang asing bisa berkomunikasi aman tanpa pernah bertemu.

**Arahan visual**



### 04. BAB · DUA KEGUNAAN SATU PASANGAN — Kunci privat juga bisa menandatangani. — Enkripsi dan tanda tangan

**Narasi VO**

Kunci publik mengenkripsi, kunci privat mendekripsi pesan rahasia.
Dibalik, kunci privat menandatangani dan semua orang bisa memverifikasi dengan kunci publik.
Satu pasangan matematis melayani kerahasiaan dan keaslian sekaligus.

**Arahan visual**



### 05. BAB · KERJA TAK TERLIHAT TIAP HARI — Di balik gembokmu. — Browser dan sertifikat

**Narasi VO**

Setiap koneksi HTTPS memakai pertukaran kunci publik di awal handshake.
Email, VPN, dan tanda tangan digital memakai pasangan yang sama.
Kotak surat 1977 itu kini mengunci seluruh internet publik.

**Arahan visual**



### 06. VONIS/JAWABAN — Berbagi kunci tanpa membocorkan rahasia. — Kriptografi

**Narasi VO**

Kunci publik mengunci untuk semua, kunci privat membuka hanya untuk pemilik.
Pasangan asimetris 1977 ini adalah fondasi kepercayaan digital modern.

**Arahan visual**



### 07. SESUDAHNYA — Kuantum mengancam, kriptografi pasca-kuantum lahir. — Kriptografi Masa Depan

**Narasi VO**

Komputer kuantum cukup besar dapat mengancam RSA di masa depan.
Standar kriptografi pasca-kuantum kini disiapkan sebelum hari itu tiba.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Public-key cryptography (ensiklopedia)
  https://en.wikipedia.org/wiki/Public-key_cryptography
- **Wikipedia EN** — RSA (cryptosystem) (ensiklopedia)
  https://en.wikipedia.org/wiki/RSA_(cryptosystem)
- **Britannica** — Diffie–Hellman — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±78 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±11 dtk — BAB · KOTAK SURAT TERTUTUP — Hanya pemilik membuka.
- ±11 dtk — BAB · 1976 KONSEP, 1977 WUJUD — Berbagi tanpa berbagi rahasia.
- ±12 dtk — BAB · DUA KEGUNAAN SATU PASANGAN — Kunci privat juga bisa menandatangani.
- ±12 dtk — BAB · KERJA TAK TERLIHAT TIAP HARI — Di balik gembokmu.
- ±8 dtk — VONIS/JAWABAN — Berbagi kunci tanpa membocorkan rahasia.
- ±8 dtk — SESUDAHNYA — Kuantum mengancam, kriptografi pasca-kuantum lahir.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Ada jenis brankas yang siapa pun bisa menguncinya, tapi hanya pemiliknya yang bisa membuka. / Itulah kunci publik: kotak surat tertutup yang menggantung di depan rumahmu. / Siapa pun bisa mengirim surat terkunci ke dalamnya — hanya kuncinya yang membuka isinya.

**BAB · KOTAK SURAT TERTUTUP — Hanya pemilik membuka.**

Bayangkan kotak surat logam dengan slot di depan rumah. //
Siapa pun bisa memasukkan amplop terkunci lewat slot itu. //
Hanya pemilik dengan kunci yang bisa mengambil dan membacanya.

**BAB · 1976 KONSEP, 1977 WUJUD — Berbagi tanpa berbagi rahasia.**

Pada 1976 Diffie dan Hellman menguraikan gagasan kunci publik. //
Setahun kemudian RSA mewujudkan sistem praktis pertamanya. //
Untuk pertama kalinya, orang asing bisa berkomunikasi aman tanpa pernah bertemu.

**BAB · DUA KEGUNAAN SATU PASANGAN — Kunci privat juga bisa menandatangani.**

Kunci publik mengenkripsi, kunci privat mendekripsi pesan rahasia. //
Dibalik, kunci privat menandatangani dan semua orang bisa memverifikasi dengan kunci publik. //
Satu pasangan matematis melayani kerahasiaan dan keaslian sekaligus.

**BAB · KERJA TAK TERLIHAT TIAP HARI — Di balik gembokmu.**

Setiap koneksi HTTPS memakai pertukaran kunci publik di awal handshake. //
Email, VPN, dan tanda tangan digital memakai pasangan yang sama. //
Kotak surat 1977 itu kini mengunci seluruh internet publik.

**VONIS/JAWABAN — Berbagi kunci tanpa membocorkan rahasia.**

Kunci publik mengunci untuk semua, kunci privat membuka hanya untuk pemilik. //
Pasangan asimetris 1977 ini adalah fondasi kepercayaan digital modern.

**SESUDAHNYA — Kuantum mengancam, kriptografi pasca-kuantum lahir.**

Komputer kuantum cukup besar dapat mengancam RSA di masa depan. //
Standar kriptografi pasca-kuantum kini disiapkan sebelum hari itu tiba.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kunci publik
- RSA 1977
- Browser dan email aman
- Pasangan kunci matematis
- HTTPS
- RSA
- VPN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
