# CPU — Pusat Pengambilan Keputusan Komputermu

CPU menjalankan siklus fetch–decode–execute: mengambil instruksi dari memori, menerjemahkannya, lalu mengeksekusinya di ALU dan register. Kecepatan clock diukur gigahertz (miliaran siklus per detik) dan performa modern ditopang banyak inti (core), pipeline, serta cache berlapis L1/L2/L3 yang menyimpan data terdekat. Intel 4004 pada 1971 umumnya disebut prosesor komersial pertama.

Hook: Anggap saja CPU sebagai pusat pengambilan keputusan di komputer. Setiap kali kamu membuka aplikasi atau mengetik sesuatu, ada jutaan instruksi yang harus diproses. Dan CPU harus mengerjakannya dengan sangat cepat — miliaran siklus per detik.

Status: Angka GHz dan jumlah inti bervariasi antar-generasi prosesor; siklus fetch-decode-execute adalah model konseptual standar.

Peringatan konten: Konten edukasi arsitektur komputer. Siklus CPU dijelaskan sebagai model konseptual dari implementasi nyata yang lebih kompleks.

### 02. BAB · TIGA LANGKAH SELALU — Siklus abadi. — Fetch–decode–execute

**Narasi VO**

CPU berputar dalam siklus ambil–terjemahkan–jalankan tanpa henti.
Program apa pun pada akhirnya adalah deretan instruksi mungil ini.
Tiga kata itu adalah seluruh hidup seorang prosesor.

**Arahan visual**

 Foto nyata: TOKOH · INTEL 4004 (Thomas Nguyen).

### 03. BAB · MILIARAN PER DETIK — Clock yang berdetak. — Gigahertz

**Narasi VO**

Clock CPU diukur dalam gigahertz. Satu GHz berarti satu miliar siklus per detik.
Prosesor modern berjalan beberapa GHz dengan banyak inti bekerja paralel.
Kecepatan mengetikmu yang terpapah seketika adalah hasil detak itu.

**Arahan visual**

 Foto nyata: ARSIP · SOCKET MOTHERBOARD (Pstrahl).

### 04. BAB · CACHE DI LAPIS DALAM — Meja terdekat prosesor. — L1, L2, L3

**Narasi VO**

Mengambil data dari RAM itu lambat dibanding kecepatan CPU.
Cache L1, L2, dan L3 menyimpan data yang baru dipakai sangat dekat dengan inti.
CPU seperti pekerja yang menyimpan alat favorit di meja, bukan di gudang.

**Arahan visual**

 Foto nyata: TOKOH · CPU (PROSESOR) (Pstrahl).

### 05. BAB · 1971: PROSESOR LAHIR — Komputer dalam satu chip. — Intel 4004

**Narasi VO**

Pada 1971 Intel memasarkan 4004, prosesor komersial pertama dalam satu keping silikon.
Ia hanya mampu beberapa ribu operasi per detik — chip kalkulator sebenarnya.
Dari situlah seluruh industri komputasi pribadi bermula.

**Arahan visual**

 Foto nyata: TOKOH · INTEL 4004 (Thomas Nguyen).

### 06. VONIS/JAWABAN — Otak yang mendetikkan miliaran keputusan. — Arsitektur Komputer

**Narasi VO**

Fetch–decode–execute, gigahertz, banyak inti, dan cache berlapis menopang semua yang kamu lakukan di komputer.
CPU adalah pusat keputusan yang berdetak tanpa pernah kelelahan.

**Arahan visual**



### 07. SESUDAHNYA — Kecepatan per inti melambat, paralelisme naik. — Kemajuan Prosesor

**Narasi VO**

Perang GHz mereda; pabrikan menambah inti dan akselerator khusus.
Detak 1971 itu kini adalah orkestra silikon multikore.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Central processing unit (ensiklopedia)
  https://en.wikipedia.org/wiki/Central_processing_unit
- **Wikipedia EN** — Intel 4004 (ensiklopedia)
  https://en.wikipedia.org/wiki/Intel_4004
- **Wikipedia EN** — CPU cache (ensiklopedia)
  https://en.wikipedia.org/wiki/CPU_cache


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±81 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±14 dtk — PROLOG — Hook
- ±10 dtk — BAB · TIGA LANGKAH SELALU — Siklus abadi.
- ±13 dtk — BAB · MILIARAN PER DETIK — Clock yang berdetak.
- ±14 dtk — BAB · CACHE DI LAPIS DALAM — Meja terdekat prosesor.
- ±13 dtk — BAB · 1971: PROSESOR LAHIR — Komputer dalam satu chip.
- ±10 dtk — VONIS/JAWABAN — Otak yang mendetikkan miliaran keputusan.
- ±7 dtk — SESUDAHNYA — Kecepatan per inti melambat, paralelisme naik.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Anggap saja CPU sebagai pusat pengambilan keputusan di komputer. / Setiap kali kamu membuka aplikasi atau mengetik sesuatu, ada jutaan instruksi yang harus diproses. / Dan CPU harus mengerjakannya dengan sangat cepat — miliaran siklus per detik.

**BAB · TIGA LANGKAH SELALU — Siklus abadi.**

CPU berputar dalam siklus ambil–terjemahkan–jalankan tanpa henti. //
Program apa pun pada akhirnya adalah deretan instruksi mungil ini. //
Tiga kata itu adalah seluruh hidup seorang prosesor.

**BAB · MILIARAN PER DETIK — Clock yang berdetak.**

Clock CPU diukur dalam gigahertz. / Satu GHz berarti satu miliar siklus per detik. //
Prosesor modern berjalan beberapa GHz dengan banyak inti bekerja paralel. //
Kecepatan mengetikmu yang terpapah seketika adalah hasil detak itu.

**BAB · CACHE DI LAPIS DALAM — Meja terdekat prosesor.**

Mengambil data dari RAM itu lambat dibanding kecepatan CPU. //
Cache L1, L2, dan L3 menyimpan data yang baru dipakai sangat dekat dengan inti. //
CPU seperti pekerja yang menyimpan alat favorit di meja, bukan di gudang.

**BAB · 1971: PROSESOR LAHIR — Komputer dalam satu chip.**

Pada 1971 Intel memasarkan 4004, prosesor komersial pertama dalam satu keping silikon. //
Ia hanya mampu beberapa ribu operasi per detik — chip kalkulator sebenarnya. //
Dari situlah seluruh industri komputasi pribadi bermula.

**VONIS/JAWABAN — Otak yang mendetikkan miliaran keputusan.**

Fetch–decode–execute, gigahertz, banyak inti, dan cache berlapis menopang semua yang kamu lakukan di komputer. //
CPU adalah pusat keputusan yang berdetak tanpa pernah kelelahan.

**SESUDAHNYA — Kecepatan per inti melambat, paralelisme naik.**

Perang GHz mereda; pabrikan menambah inti dan akselerator khusus. //
Detak 1971 itu kini adalah orkestra silikon multikore.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- CPU (prosesor)
- Intel 4004
- Socket motherboard
- Cache L1/L2/L3
- CPU
- L1
- L2
- L3
- RAM
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
