# GPU vs CPU — Seribu Kaki di Satu Kepala

CPU dirancang untuk logika bercabang kompleks dengan sedikit inti cepat dan latensi rendah. GPU memiliki ribuan inti lebih sederhana yang unggul pada tugas paralel massal yang sama — pertama rendering grafis, kemudian juga komputasi umum dan pelatihan AI melalui CUDA (2007) dan seterusnya. GPU modern jauh melampaui CPU pada operasi matriks besar yang menjadi basis deep learning.

Hook: CPU itu pelari cepat dengan sedikit kaki yang sangat kuat. GPU sebaliknya: ribuan tangan kecil yang masing-masing sederhana, tapi mengerjakan jutaan tugas gambar sekaligus. Itulah sebabnya kartu grafis yang sama kini juga melatih kecerdasan buatan.

Status: Perbandingan inti adalah ilustrasi arsitektur umum; angka pasti bervariasi besar antar-model GPU dan CPU.

Peringatan konten: Konten edukasi arsitektur komputasi. Perbandingan GPU–CPU disajikan sebagai spesialisasi, bukan perlombaan mutlak.

### 02. BAB · SEDIKIT KAKI, SANGAT KUAT — Untuk keputusan bercabang. — CPU inti cepat

**Narasi VO**

CPU punya sedikit inti yang sangat cepat dan cerdas menghadapi cabang logika.
Ia unggul menjalankan sistem operasi dan program dengan langkah tak terduga.
Satu pelari cepat ini tidak pernah tergantikan posisinya.

**Arahan visual**



### 03. BAB · RIBUAN TANGAN KECIL — Jutaan piksel sekaligus. — GPU paralel massal

**Narasi VO**

Setiap piksel di layarmu adalah tugas kecil yang bisa dikerjakan tetangganya.
GPU membagi pekerjaan itu ke ribuan inti sederhana yang bekerja serentak.
Hasilnya gambar bergerak mulus yang tidak sanggup ditarik satu inti pun.

**Arahan visual**



### 04. BAB · DARI GAMBAR KE AI — Kelerengnya berputar. — CUDA 2007

**Narasi VO**

Pada 2007 CUDA membuka GPU untuk komputasi non-grafis.
Para peneliti menyadari operasi matriks AI sangat cocok untuk ribuan inti itu.
Kartu gambar pun menjadi mesin latih kecerdasan buatan dunia.

**Arahan visual**



### 05. BAB · BUKAN SATU LAWAN SATU — Tim, bukan duel. — Dua spesialis

**Narasi VO**

Komputer modern membagi pekerjaan: CPU memimpin dan memutuskan, GPU mengerjakan hitungan masal.
Menghapus salah satu akan melumpuhkan separuh kemampuannya.
Mereka adalah duo, bukan rival.

**Arahan visual**



### 06. VONIS/JAWABAN — Pelari cepat dan tentara semut. — Komputasi Modern

**Narasi VO**

CPU menangani logika kompleks, GPU menangani paralel massal.
AI modern hidup di atas pundak ribuan tangan kecil GPU.

**Arahan visual**



### 07. SESUDAHNYA — GPU jadi komoditas strategis. — Industri AI

**Narasi VO**

Permintaan GPU untuk AI melampaui pasar game dan membentuk geopolitik chip.
Ribuan tangan kecil itu kini menentukan kurikulum riset dunia.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Graphics processing unit (ensiklopedia)
  https://en.wikipedia.org/wiki/Graphics_processing_unit
- **Wikipedia EN** — CUDA (ensiklopedia)
  https://en.wikipedia.org/wiki/CUDA
- **Britannica** — GPU vs CPU — Britannica (ensiklopedia)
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
- ±14 dtk — PROLOG — Hook
- ±13 dtk — BAB · SEDIKIT KAKI, SANGAT KUAT — Untuk keputusan bercabang.
- ±14 dtk — BAB · RIBUAN TANGAN KECIL — Jutaan piksel sekaligus.
- ±12 dtk — BAB · DARI GAMBAR KE AI — Kelerengnya berputar.
- ±10 dtk — BAB · BUKAN SATU LAWAN SATU — Tim, bukan duel.
- ±7 dtk — VONIS/JAWABAN — Pelari cepat dan tentara semut.
- ±8 dtk — SESUDAHNYA — GPU jadi komoditas strategis.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

CPU itu pelari cepat dengan sedikit kaki yang sangat kuat. / GPU sebaliknya: ribuan tangan kecil yang masing-masing sederhana, tapi mengerjakan jutaan tugas gambar sekaligus. / Itulah sebabnya kartu grafis yang sama kini juga melatih kecerdasan buatan.

**BAB · SEDIKIT KAKI, SANGAT KUAT — Untuk keputusan bercabang.**

CPU punya sedikit inti yang sangat cepat dan cerdas menghadapi cabang logika. //
Ia unggul menjalankan sistem operasi dan program dengan langkah tak terduga. //
Satu pelari cepat ini tidak pernah tergantikan posisinya.

**BAB · RIBUAN TANGAN KECIL — Jutaan piksel sekaligus.**

Setiap piksel di layarmu adalah tugas kecil yang bisa dikerjakan tetangganya. //
GPU membagi pekerjaan itu ke ribuan inti sederhana yang bekerja serentak. //
Hasilnya gambar bergerak mulus yang tidak sanggup ditarik satu inti pun.

**BAB · DARI GAMBAR KE AI — Kelerengnya berputar.**

Pada 2007 CUDA membuka GPU untuk komputasi non-grafis. //
Para peneliti menyadari operasi matriks AI sangat cocok untuk ribuan inti itu. //
Kartu gambar pun menjadi mesin latih kecerdasan buatan dunia.

**BAB · BUKAN SATU LAWAN SATU — Tim, bukan duel.**

Komputer modern membagi pekerjaan: CPU memimpin dan memutuskan, GPU mengerjakan hitungan masal. //
Menghapus salah satu akan melumpuhkan separuh kemampuannya. //
Mereka adalah duo, bukan rival.

**VONIS/JAWABAN — Pelari cepat dan tentara semut.**

CPU menangani logika kompleks, GPU menangani paralel massal. //
AI modern hidup di atas pundak ribuan tangan kecil GPU.

**SESUDAHNYA — GPU jadi komoditas strategis.**

Permintaan GPU untuk AI melampaui pasar game dan membentuk geopolitik chip. //
Ribuan tangan kecil itu kini menentukan kurikulum riset dunia.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- GPU
- CUDA
- Slot PCIe kartu grafis
- Operasi matriks AI
- AI
- CPU
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
