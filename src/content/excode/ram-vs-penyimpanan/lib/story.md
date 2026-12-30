# RAM vs Penyimpanan — Meja Kerja vs Gudang Arsip

RAM adalah memori volatil yang cepat untuk data dan program yang sedang berjalan; isinya hilang saat daya mati. Penyimpanan (SSD/HDD) bersifat non-volatil dan mempertahankan data tanpa daya, tetapi jauh lebih lambat dari RAM. Komputer menukarkan file antara keduanya: sistem operasi memuat program dari penyimpanan ke RAM saat dibuka, karena CPU hanya bekerja langsung dengan data di RAM dan cache-nya.

Hook: RAM itu meja kerja: begitu listrik mati, mejanya kosong. Penyimpanan adalah gudangnya: lebih lambat dijangkau, tapi file dan foto berhargamu aman menginap bertahun-tahun. Keduanya memori, kenapa mereka begitu berbeda?

Status: Perbedaan volatil vs non-volatil adalah definisi standar; rasio kecepatan bervariasi antar-generasi perangkat.

Peringatan konten: Konten edukasi memori komputer. RAM vs penyimpanan dijelaskan sebagai dua peran berbeda, bukan saingan.

### 02. BAB · MEJA YANG KOSONG SAAT LAMPU MATI — RAM tidak menyimpan apa pun. — Volatile

**Narasi VO**

RAM menyimpan program dan data yang sedang bekerja.
Begitu komputer mati, seluruh isi RAM lenyap seketika.
Itulah sebabnya pekerjaan yang belum disimpan bisa hilang saat listrik padam.

**Arahan visual**

 Foto nyata: ARSIP · SLOT DIMM MOTHERBOARD (An-d).

### 03. BAB · GUDANG YANG SABAR — File menginap bertahun-tahun. — Non-volatil

**Narasi VO**

SSD dan HDD menyimpan file tanpa membutuhkan daya.
Foto, dokumen, dan sistem operasi tinggal di sana dengan aman.
Harganya: jauh lebih lambat dijangkau daripada RAM.

**Arahan visual**

 Foto nyata: ARSIP · HILANG SAAT MATI DAYA (An-d).

### 04. BAB · CPU HANYA BEKERJA DI MEJA — RAM adalah lantai kerjanya. — Dimuat dulu baru jalan

**Narasi VO**

CPU tidak menjalankan program langsung dari penyimpanan.
Sistem operasi memuatnya ke RAM terlebih dahulu.
RAM penuh membuat komputer mulai menukar data ke penyimpanan — terasa melambat.

**Arahan visual**

 Foto nyata: TOKOH · RAM (An-d).

### 05. BAB · LEBIH BANYAK MEJA, LEBIH LAPANG — Terasa di multitasking. — Kapasitas RAM

**Narasi VO**

RAM lebih besar membuat lebih banyak aplikasi terbuka sekaligus tanpa terseret.
Penyimpanan besar tidak menggantinya: gudang penuh tetap gudang yang lambat.
Dua angka itu menjawab dua pertanyaan berbeda.

**Arahan visual**

 Foto nyata: ARSIP · SLOT DIMM MOTHERBOARD (An-d).

### 06. VONIS/JAWABAN — Meja untuk bekerja, gudang untuk menyimpan. — Memori Komputer

**Narasi VO**

RAM volatile dan kilat, penyimpanan permanen dan lambat.
Komputer membutuhkan keduanya persis karena mereka berbeda.

**Arahan visual**



### 07. SESUDAHNYA — Hibrida makin canggih. — Teknologi Memori

**Narasi VO**

NVMe dan RAM generasi baru mempersempit jurang kecepatan keduanya.
Meja dan gudang kini dihubungkan jalan tol serat optik digital.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Random-access memory (ensiklopedia)
  https://en.wikipedia.org/wiki/Random-access_memory
- **Wikipedia EN** — Memory hierarchy (ensiklopedia)
  https://en.wikipedia.org/wiki/Memory_hierarchy
- **Britannica** — Volatile memory — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±74 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±11 dtk — BAB · MEJA YANG KOSONG SAAT LAMPU MATI — RAM tidak menyimpan apa pun.
- ±10 dtk — BAB · GUDANG YANG SABAR — File menginap bertahun-tahun.
- ±11 dtk — BAB · CPU HANYA BEKERJA DI MEJA — RAM adalah lantai kerjanya.
- ±12 dtk — BAB · LEBIH BANYAK MEJA, LEBIH LAPANG — Terasa di multitasking.
- ±6 dtk — VONIS/JAWABAN — Meja untuk bekerja, gudang untuk menyimpan.
- ±8 dtk — SESUDAHNYA — Hibrida makin canggih.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

RAM itu meja kerja: begitu listrik mati, mejanya kosong. / Penyimpanan adalah gudangnya: lebih lambat dijangkau, tapi file dan foto berhargamu aman menginap bertahun-tahun. / Keduanya memori, kenapa mereka begitu berbeda?

**BAB · MEJA YANG KOSONG SAAT LAMPU MATI — RAM tidak menyimpan apa pun.**

RAM menyimpan program dan data yang sedang bekerja. //
Begitu komputer mati, seluruh isi RAM lenyap seketika. //
Itulah sebabnya pekerjaan yang belum disimpan bisa hilang saat listrik padam.

**BAB · GUDANG YANG SABAR — File menginap bertahun-tahun.**

SSD dan HDD menyimpan file tanpa membutuhkan daya. //
Foto, dokumen, dan sistem operasi tinggal di sana dengan aman. //
Harganya: jauh lebih lambat dijangkau daripada RAM.

**BAB · CPU HANYA BEKERJA DI MEJA — RAM adalah lantai kerjanya.**

CPU tidak menjalankan program langsung dari penyimpanan. //
Sistem operasi memuatnya ke RAM terlebih dahulu. //
RAM penuh membuat komputer mulai menukar data ke penyimpanan — terasa melambat.

**BAB · LEBIH BANYAK MEJA, LEBIH LAPANG — Terasa di multitasking.**

RAM lebih besar membuat lebih banyak aplikasi terbuka sekaligus tanpa terseret. //
Penyimpanan besar tidak menggantinya: gudang penuh tetap gudang yang lambat. //
Dua angka itu menjawab dua pertanyaan berbeda.

**VONIS/JAWABAN — Meja untuk bekerja, gudang untuk menyimpan.**

RAM volatile dan kilat, penyimpanan permanen dan lambat. //
Komputer membutuhkan keduanya persis karena mereka berbeda.

**SESUDAHNYA — Hibrida makin canggih.**

NVMe dan RAM generasi baru mempersempit jurang kecepatan keduanya. //
Meja dan gudang kini dihubungkan jalan tol serat optik digital.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- RAM
- Memory paging
- Slot DIMM motherboard
- Hilang saat mati daya
- CPU
- HDD
- SSD
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
