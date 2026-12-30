# Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca

Enkripsi ujung-ke-ujung (E2EE) pada aplikasi pesan modern mengenkripsi isi pesan di perangkat pengirim dengan kunci yang hanya dimiliki perangkat penerima, biasanya melalui protokol Signal dengan pertukaran kunci Diffie-Hellman berlapis dan kunci sesi yang berganti per pesan (forward secrecy). Server hanya meneruskan ciphertext tanpa kunci, sehingga tidak dapat membaca isi walau menyimpan pesannya. Batasannya: E2EE melindungi isi dalam perjalanan, bukan gawai yang sudah terinfeksi atau tangkapan layar penerima.

Hook: Hanya pengirim dan penerima bisa membaca. Enkripsi ujung-ke-ujung mengunci pesan di perangkatmu sebelum server menyentuhnya.

Status: Penjelasan prinsip E2EE modern (Signal Protocol); fitur tiap aplikasi bervariasi termasuk enkripsi cadangan cloud.

Peringatan konten: Pembahasan kriptografi komunikatif umum untuk edukasi; bukan panduan menghindari penegakan hukum.

### 02. BAB · AMPLOP TERTUTUP — Pengantar buta. — Peran server

**Narasi VO**

Server pesan meneruskan setiap pesan tanpa pernah bisa membacanya.
Yang dilihat server hanyalah ciphertext, deretan karakter tak bermakna tanpa kunci penerima.
Walau operator server jahat, isi percakapan tetap bukan miliknya.

**Arahan visual**



### 03. BAB · KUNCI BERTUKAR AMAN — Tanpa pernah bertemu fisik. — Diffie-Hellman

**Narasi VO**

Dua perangkat menegosiasikan kunci sesi bersama melalui matematika pertukaran kunci publik.
Kunci bersama itu tidak pernah melintasi jaringan dalam bentuk aslinya.
Penyerang yang menyadap seluruh negosiasi tetap tidak dapat menurunkannya.

**Arahan visual**



### 04. BAB · KUNCI BARU TIAP PESAN — Bocor satu, lain aman. — Forward secrecy

**Narasi VO**

Protokol modern seperti Signal mengganti kunci sesi pada setiap pesan atau sesi singkat.
Kebocoran satu kunci hanya membuka pesan terkait, bukan seluruh riwayat percakapan.
Inilah makna forward secrecy: masa lalu tetap terkunci walau kunci kini jatuh.

**Arahan visual**



### 05. BAB · BATASNYA DI UJUNG — E2EE bukan jimat. — Keamanan gawai

**Narasi VO**

Enkripsi melindungi isi dalam perjalanan, bukan layar yang sudah disadap perangkat lunak jahat.
Tangkapan layar penerima dan cadangan cloud yang tak terenkripsi adalah jalur baca lain.
Keamanantotal selalu ditentukan ujung terlemahnya: gawai manusia dan perangkatnya.

**Arahan visual**



### 06. VONIS/JAWABAN — Dua ujung memegang kunci. — Aplikasi pesan

**Narasi VO**

Server hanya mengantar amplop tertutup selamanya.
Forward secrecy menjaga masa lalu tetap terkunci.

**Arahan visual**



### 07. SESUDAHNYA — Privasi adalah arsitektur, bukan janji. — Kriptografi pesan

**Narasi VO**

Tanpa kunci di server, tidak ada yang bisa diserahkan secara paksa di sana.
Titik lemah selalu berpindah ke gawai penggunanya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — End-to-end encryption (ensiklopedia)
  https://en.wikipedia.org/wiki/End-to-end_encryption
- **Wikipedia EN** — Signal Protocol (ensiklopedia)
  https://en.wikipedia.org/wiki/Signal_Protocol
- **Signal** — Signal — resmi (resmi)
  https://signal.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±72 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±12 dtk — BAB · AMPLOP TERTUTUP — Pengantar buta.
- ±12 dtk — BAB · KUNCI BERTUKAR AMAN — Tanpa pernah bertemu fisik.
- ±15 dtk — BAB · KUNCI BARU TIAP PESAN — Bocor satu, lain aman.
- ±14 dtk — BAB · BATASNYA DI UJUNG — E2EE bukan jimat.
- ±5 dtk — VONIS/JAWABAN — Dua ujung memegang kunci.
- ±8 dtk — SESUDAHNYA — Privasi adalah arsitektur, bukan janji.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Hanya pengirim dan penerima bisa membaca. / Enkripsi ujung-ke-ujung mengunci pesan di perangkatmu sebelum server menyentuhnya.

**BAB · AMPLOP TERTUTUP — Pengantar buta.**

Server pesan meneruskan setiap pesan tanpa pernah bisa membacanya. //
Yang dilihat server hanyalah ciphertext, deretan karakter tak bermakna tanpa kunci penerima. //
Walau operator server jahat, isi percakapan tetap bukan miliknya.

**BAB · KUNCI BERTUKAR AMAN — Tanpa pernah bertemu fisik.**

Dua perangkat menegosiasikan kunci sesi bersama melalui matematika pertukaran kunci publik. //
Kunci bersama itu tidak pernah melintasi jaringan dalam bentuk aslinya. //
Penyerang yang menyadap seluruh negosiasi tetap tidak dapat menurunkannya.

**BAB · KUNCI BARU TIAP PESAN — Bocor satu, lain aman.**

Protokol modern seperti Signal mengganti kunci sesi pada setiap pesan atau sesi singkat. //
Kebocoran satu kunci hanya membuka pesan terkait, bukan seluruh riwayat percakapan. //
Inilah makna forward secrecy: masa lalu tetap terkunci walau kunci kini jatuh.

**BAB · BATASNYA DI UJUNG — E2EE bukan jimat.**

Enkripsi melindungi isi dalam perjalanan, bukan layar yang sudah disadap perangkat lunak jahat. //
Tangkapan layar penerima dan cadangan cloud yang tak terenkripsi adalah jalur baca lain. //
Keamanantotal selalu ditentukan ujung terlemahnya: gawai manusia dan perangkatnya.

**VONIS/JAWABAN — Dua ujung memegang kunci.**

Server hanya mengantar amplop tertutup selamanya. //
Forward secrecy menjaga masa lalu tetap terkunci.

**SESUDAHNYA — Privasi adalah arsitektur, bukan janji.**

Tanpa kunci di server, tidak ada yang bisa diserahkan secara paksa di sana. //
Titik lemah selalu berpindah ke gawai penggunanya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kunci privat pengguna
- Server pesan
- Gawai pengirim menuju penerima
- Pertukaran kunci Signal
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
