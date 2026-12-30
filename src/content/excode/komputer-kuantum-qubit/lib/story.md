# Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus

Komputer kuantum memanipulasi qubit yang dapat berada dalam superposisi keadaan basis serta terkait (entangled) satu sama lain, memungkinkan ruang keadaan bersama yang tumbuh eksponensial dengan jumlah qubit. Gate kuantum memutar keadaan ini dan interferensi membuat amplitudo jawaban salah saling meniadakan dalam algoritma tertentu (mis. algoritma Shor untuk faktorisasi dan Grover untuk pencarian), bukan mencoba semua jawaban dan membaca semuanya — pengukuran selalu runtuh menjadi satu hasil klasik.

Hook: Qubit bisa berada di antara 0 dan 1 sekaligus — bukan nol, bukan satu. Dengan 50 qubit yang terikat, ruang keadaannya mencapai lebih dari 1 kuadriliun kemungkinan. Tapi komputer kuantum bukan mencoba semua jawaban sekaligus. Lalu bagaimana ia menemukan jawaban benar?

Status: Prinsip superposisi, entanglement, dan pengukuran adalah mekanika kuantum standar; keunggulan praktis terbukti baru untuk masalah spesifik tertentu.

Peringatan konten: Konten edukasi komputasi kuantum. Qubit dijelaskan sebagai sistem probabilistik terkontrol, bukan sihir paralel.

### 02. BAB · BUKAN NOL ATAU SATU — Campuran keduanya sekaligus. — Superposisi qubit

**Narasi VO**

Bit klasik selalu tepat 0 atau 1 dalam satu waktu.
Qubit dapat berada dalam campuran terukur keduanya — superposisi.
Satu qubit membawa kemungkinan, bukan kepastian.

**Arahan visual**

 Foto nyata: ARSIP · INTERFERENSI AMPLITUDO (Dev Jadiya).

### 03. BAB · TERIKAT MENJADI SATU SISTEM — Korelasi lebih dari sekadar kebetulan. — Entanglement

**Narasi VO**

Qubit-qubit yang terikat tidak dapat dideskripsikan sendiri-sendiri.
Keadaan bersamanya tumbuh eksponensial seiring jumlah qubit.
Keterikatan itulah bahan bakar ruang hitung kuantum.

**Arahan visual**

 Foto nyata: ARSIP · KRIOSTAT LABORATORIUM (Dev Jadiya).

### 04. BAB · INTERFERENSI, BUKAN SULAP — Kuatkan yang benar. — Batalkan yang salah

**Narasi VO**

Gate kuantum memutar amplitudo keadaan sehingga jawaban salah saling meniadakan.
Algoritma Shor (1994) memanfaatkannya untuk memfaktorkan bilangan besar.
Komputer kuantum bukan mencoba semuanya — ia mengatur interferensinya.

**Arahan visual**

 Foto nyata: ARSIP · INTERFERENSI AMPLITUDO (Dev Jadiya).

### 05. BAB · PENGUKURAN SELALU RUNTUH — Kemungkinan menjadi kepastian. — Satu hasil klasik

**Narasi VO**

Saat diukur, superposisi runtuh menjadi satu hasil 0 atau 1 yang probabilistik.
Karena itu algoritma kuantum diulang untuk memperkuat jawaban benar.
Sihirnya bukan membaca semua jawaban — melainkan mengarahkan probabilitasnya.

**Arahan visual**

 Foto nyata: ARSIP · KRIOSTAT LABORATORIUM (Dev Jadiya).

### 06. VONIS/JAWABAN — Kemungkinan yang dikendalikan, bukan dicoba semua. — Komputasi Kuantum

**Narasi VO**

Qubit dalam superposisi dan terikat, diatur interferensi, dibaca sebagai satu hasil probabilistik.
Komputer kuantum adalah mesin probabilitas yang sangat terkontrol.

**Arahan visual**



### 07. SESUDAHNYA — Skala masih rapuh. — Teknologi Kuantum

**Narasi VO**

Qubit rentan derau dan decoherence sehingga koreksi kesalahan kuantum menjadi tantangan utama.
Raksasa probabilitas itu masih perlu pendinginan ekstrem untuk stabil.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Quantum computing (ensiklopedia)
  https://en.wikipedia.org/wiki/Quantum_computing
- **Wikipedia EN** — Qubit (ensiklopedia)
  https://en.wikipedia.org/wiki/Qubit
- **Wikipedia EN** — Shor's algorithm (ensiklopedia)
  https://en.wikipedia.org/wiki/Shor's_algorithm


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±76 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±10 dtk — BAB · BUKAN NOL ATAU SATU — Campuran keduanya sekaligus.
- ±9 dtk — BAB · TERIKAT MENJADI SATU SISTEM — Korelasi lebih dari sekadar kebetulan.
- ±11 dtk — BAB · INTERFERENSI, BUKAN SULAP — Kuatkan yang benar.
- ±12 dtk — BAB · PENGUKURAN SELALU RUNTUH — Kemungkinan menjadi kepastian.
- ±8 dtk — VONIS/JAWABAN — Kemungkinan yang dikendalikan, bukan dicoba semua.
- ±9 dtk — SESUDAHNYA — Skala masih rapuh.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Qubit bisa berada di antara 0 dan 1 sekaligus — bukan nol, bukan satu. / Dengan 50 qubit yang terikat, ruang keadaannya mencapai lebih dari 1 kuadriliun kemungkinan. / Tapi komputer kuantum bukan mencoba semua jawaban sekaligus. / Lalu bagaimana ia menemukan jawaban benar?

**BAB · BUKAN NOL ATAU SATU — Campuran keduanya sekaligus.**

Bit klasik selalu tepat 0 atau 1 dalam satu waktu. //
Qubit dapat berada dalam campuran terukur keduanya — superposisi. //
Satu qubit membawa kemungkinan, bukan kepastian.

**BAB · TERIKAT MENJADI SATU SISTEM — Korelasi lebih dari sekadar kebetulan.**

Qubit-qubit yang terikat tidak dapat dideskripsikan sendiri-sendiri. //
Keadaan bersamanya tumbuh eksponensial seiring jumlah qubit. //
Keterikatan itulah bahan bakar ruang hitung kuantum.

**BAB · INTERFERENSI, BUKAN SULAP — Kuatkan yang benar.**

Gate kuantum memutar amplitudo keadaan sehingga jawaban salah saling meniadakan. //
Algoritma Shor (1994) memanfaatkannya untuk memfaktorkan bilangan besar. //
Komputer kuantum bukan mencoba semuanya — ia mengatur interferensinya.

**BAB · PENGUKURAN SELALU RUNTUH — Kemungkinan menjadi kepastian.**

Saat diukur, superposisi runtuh menjadi satu hasil 0 atau 1 yang probabilistik. //
Karena itu algoritma kuantum diulang untuk memperkuat jawaban benar. //
Sihirnya bukan membaca semua jawaban — melainkan mengarahkan probabilitasnya.

**VONIS/JAWABAN — Kemungkinan yang dikendalikan, bukan dicoba semua.**

Qubit dalam superposisi dan terikat, diatur interferensi, dibaca sebagai satu hasil probabilistik. //
Komputer kuantum adalah mesin probabilitas yang sangat terkontrol.

**SESUDAHNYA — Skala masih rapuh.**

Qubit rentan derau dan decoherence sehingga koreksi kesalahan kuantum menjadi tantangan utama. //
Raksasa probabilitas itu masih perlu pendinginan ekstrem untuk stabil.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Qubit
- Algoritma Shor 1994
- Kriostat laboratorium
- Interferensi amplitudo
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
