# Fotografi Malam Komputasi — Ponsel Melihat dalam Gelap

Mode malam ponsel tidak sekadar menaikkan eksposur satu jepretan. Ia menangkap rangkaian frame berurutan dalam kegelapan, lalu algoritma menggabungkan yang terbaik dari tiap frame — satu terang di area ini, satu tajam di area itu — sambil mengurangi derau dan menyelaraskan gerakan. Hasil gabungan komputasional inilah yang membuat foto malam ponsel tajam dan terang jauh melampaui kemampuan satu frame kamera kecil dalam gelap yang sama pada era sebelum komputasi fotografi.

Hook: Foto malam dari kegelapan. Ponsel menggabungkan selusin frame gelap menjadi satu foto terang dengan komputasi cahayanya.

Status: Penjelasan fotografi komputasi burst-frame umum; algoritma tiap produsen bersifat proprietary dan berbeda antar model.

Peringatan konten: Pembahasan kamera ponsel umum; hasil mode malam bergantung kondisi cahaya dan guncangan tangan.

### 02. BAB · SATU FRAME TERLALU GELAP — Kecil dan haus cahaya. — Keterbatasan sensor

**Narasi VO**

Sensor kamera ponsel yang mungil menangkap sangat sedikit cahaya pada adegan malam yang gelap.
Satu jepretan biasa hasilnya gelap, berderau, dan kabur hampir tidak dapat dikenali sama sekali.
Era sebelum komputasi malam menerima hasil buruk itu sebagai batas fisik sensor kecil.

**Arahan visual**



### 03. BAB · BANYAK FRAME SEKALIGUS — Selusin jepretan beruntun. — Burst malam

**Narasi VO**

Mode malam modern menangkap rangkaian belasan frame berurutan selama beberapa detik pemotretan.
Setiap frame membawa potongan informasi cahaya terbaik dari adegan gelap yang sama.
Tangan yang sedikit bergoyang pun masih tertoleransi karena sistem menyelaraskan frame-frame itu.

**Arahan visual**



### 04. BAB · ALGORITMA MENJAHIT CAHAYA — Terbaik dari tiap frame. — Penggabungan cerdas

**Narasi VO**

Algoritma menyelaraskan semua frame lalu menjahit bagian terbaik tiap frame menjadi satu gambar utuh.
Area terang diambil dari frame terekam terbaik dan derau direduksi gabungan multi-frame itu.
Hasilnya foto malam terang dan tajam yang mustahil dari jepretan tunggal sebelumnya.

**Arahan visual**



### 05. BAB · GUNCANGAN MASIH MAMPUS — Tahan sedikit goyang. — Batasan gerak

**Narasi VO**

Penggabungan multi-frame menoleransi guncangan tangan kecil yang biasanya merusak foto malam.
Gerakan subjek yang cepat tetap menjadi tantangan algoritma karena frame-frame bergeser karenanya.
Diam beberapa detik tetap memberi hasil malam komputasi terbaik bagi penggunanya.

**Arahan visual**



### 06. VONIS/JAWABAN — Selusin gelap menjadi satu terang. — Fotografi komputasi

**Narasi VO**

Mode malam menggabungkan terbaik banyak frame menjadi satu foto akhir.
Sensor kecil kalah oleh komputasi multi-frame di malam hari.

**Arahan visual**



### 07. SESUDAHNYA — Kegelapan kini bukan akhir foto. — Kamera ponsel

**Narasi VO**

Algoritma menjahit cahaya dari belasan frame gelap berurutan.
Ponsel melihat jauh melampaui mata pemiliknya di malam hari.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Computational photography (ensiklopedia)
  https://en.wikipedia.org/wiki/Computational_photography
- **Wikipedia EN** — Night mode photography (ensiklopedia)
  https://en.wikipedia.org/wiki/Night_mode_(smartphone)
- **Google Research** — Google Pixel Night Sight research (resmi)
  https://research.google/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±84 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±17 dtk — BAB · SATU FRAME TERLALU GELAP — Kecil dan haus cahaya.
- ±15 dtk — BAB · BANYAK FRAME SEKALIGUS — Selusin jepretan beruntun.
- ±16 dtk — BAB · ALGORITMA MENJAHIT CAHAYA — Terbaik dari tiap frame.
- ±14 dtk — BAB · GUNCANGAN MASIH MAMPUS — Tahan sedikit goyang.
- ±8 dtk — VONIS/JAWABAN — Selusin gelap menjadi satu terang.
- ±7 dtk — SESUDAHNYA — Kegelapan kini bukan akhir foto.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Foto malam dari kegelapan. / Ponsel menggabungkan selusin frame gelap menjadi satu foto terang dengan komputasi cahayanya.

**BAB · SATU FRAME TERLALU GELAP — Kecil dan haus cahaya.**

Sensor kamera ponsel yang mungil menangkap sangat sedikit cahaya pada adegan malam yang gelap. //
Satu jepretan biasa hasilnya gelap, berderau, dan kabur hampir tidak dapat dikenali sama sekali. //
Era sebelum komputasi malam menerima hasil buruk itu sebagai batas fisik sensor kecil.

**BAB · BANYAK FRAME SEKALIGUS — Selusin jepretan beruntun.**

Mode malam modern menangkap rangkaian belasan frame berurutan selama beberapa detik pemotretan. //
Setiap frame membawa potongan informasi cahaya terbaik dari adegan gelap yang sama. //
Tangan yang sedikit bergoyang pun masih tertoleransi karena sistem menyelaraskan frame-frame itu.

**BAB · ALGORITMA MENJAHIT CAHAYA — Terbaik dari tiap frame.**

Algoritma menyelaraskan semua frame lalu menjahit bagian terbaik tiap frame menjadi satu gambar utuh. //
Area terang diambil dari frame terekam terbaik dan derau direduksi gabungan multi-frame itu. //
Hasilnya foto malam terang dan tajam yang mustahil dari jepretan tunggal sebelumnya.

**BAB · GUNCANGAN MASIH MAMPUS — Tahan sedikit goyang.**

Penggabungan multi-frame menoleransi guncangan tangan kecil yang biasanya merusak foto malam. //
Gerakan subjek yang cepat tetap menjadi tantangan algoritma karena frame-frame bergeser karenanya. //
Diam beberapa detik tetap memberi hasil malam komputasi terbaik bagi penggunanya.

**VONIS/JAWABAN — Selusin gelap menjadi satu terang.**

Mode malam menggabungkan terbaik banyak frame menjadi satu foto akhir. //
Sensor kecil kalah oleh komputasi multi-frame di malam hari.

**SESUDAHNYA — Kegelapan kini bukan akhir foto.**

Algoritma menjahit cahaya dari belasan frame gelap berurutan. //
Ponsel melihat jauh melampaui mata pemiliknya di malam hari.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Rangkaian frame malam
- Algoritma penggabungan
- Jalanan malam kota
- Mode malam ponsel
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
