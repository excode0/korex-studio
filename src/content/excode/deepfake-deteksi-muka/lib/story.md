# Deepfake — Wajah yang Dipinjam Mesin

Deepfake adalah media sintetis yang dibuat atau dimanipulasi dengan AI generatif, awalnya populer lewat autoencoder wajah pada 2017 dan kini juga model difusi dan reenactment. Detektor modern mencari artefak seperti nier alami mata, sinkronisasi bibir-audio, dan konsistensi tepi wajah, tetapi deteksi bersifat probabilistik dan terus dikejar oleh kualitas generator baru.

Hook: Wajah seseorang bisa dipinjam mesin: ekspresi ditukar, bibir digerakkan mengucapkan kata lain, potret diam dihidupkan. Istilah deepfake lahir di forum internet pada 2017 — sejak itu deteksi palsu menjadi perlombaan tanpa garis akhir. Bisakah matamu masih membedakan yang asli?

Status: Istilah deepfake dipopulerkan di Reddit pada 2017; detektor bersifat probabilistik dan tidak pernah sempurna melawan generator terbaru.

Peringatan konten: Konten edukasi literasi media. Deepfake dijelaskan sebagai teknologi manipulasi, bukan panduan membuatnya.

### 02. BAB · 2017 NAMA LAHIR — Satu akun, satu istilah. — Forum Reddit

**Narasi VO**

Pada akhir 2017 pengguna forum mempopulerkan kata ‘deepfake’ untuk video tukar wajah dengan deep learning.
Teknik awalnya memakai autoencoder yang belajar wajah sumber dan target.
Sebuah istilah internet menjadi nama kategori teknologi global.

**Arahan visual**



### 03. BAB · GENERATOR MAKIN HALUS — Artefak makin mengecil. — GAN ke difusi

**Narasi VO**

Generator berkembang dari GAN ke model difusi dan reenactment penggerak wajah.
Bibir, ekspresi, dan kepala kini digerakkan mengikuti audio dengan semakin sinkron.
Setiap lonjakan kualitas menghapus artefak yang kemarin mudah ditangkap.

**Arahan visual**



### 04. BAB · DETEKTOR BERBURU ARTEFAK — Perlombaan probabilitas. — Mata, bibir, tepi

**Narasi VO**

Detektor memeriksa kedipan tidak wajar, sinkron bibir-audio, dan tepi wajah yang retak.
Hasilnya skor probabilitas, bukan kepastian mutlak.
Detektor terbaik pun tertinggal satu generasi di belakang generator terbaru.

**Arahan visual**



### 05. BAB · VERIFIKASI MENJADI KUNCI — Sumber lebih penting dari mata. — Provenance dan konteks

**Narasi VO**

Tanda asal konten (provenance) dan cek sumber kini sama pentingnya dengan deteksi visual.
Literasi media mengajarkan memeriksa asal sebelum menyimpulkan.
Mata manusia bukan lagi alat verifikasi yang cukup.

**Arahan visual**



### 06. VONIS/JAWABAN — Mata bukan lagi bukti. — Literasi Media AI

**Narasi VO**

Generator dan detektor berlari beriringan tanpa garis akhir yang pasti.
Di era deepfake, sumber konten sama berharganya dengan isinya.

**Arahan visual**



### 07. SESUDAHNYA — Regulasi dan watermark berkembang. — Kebijakan AI

**Narasi VO**

Standar provenance konten dan kewajiban label sintetis sedang dibangun berbagai yurisdiksi.
Wajah pinjaman mesin itu kini harus membawa labelnya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Deepfake (ensiklopedia)
  https://en.wikipedia.org/wiki/Deepfake
- **Britannica** — Deepfake — Britannica (ensiklopedia)
  https://www.britannica.com/
- **C2PA** — C2PA content provenance (resmi)
  https://c2pa.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±14 dtk — BAB · 2017 NAMA LAHIR — Satu akun, satu istilah.
- ±13 dtk — BAB · GENERATOR MAKIN HALUS — Artefak makin mengecil.
- ±12 dtk — BAB · DETEKTOR BERBURU ARTEFAK — Perlombaan probabilitas.
- ±12 dtk — BAB · VERIFIKASI MENJADI KUNCI — Sumber lebih penting dari mata.
- ±8 dtk — VONIS/JAWABAN — Mata bukan lagi bukti.
- ±8 dtk — SESUDAHNYA — Regulasi dan watermark berkembang.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Wajah seseorang bisa dipinjam mesin: ekspresi ditukar, bibir digerakkan mengucapkan kata lain, potret diam dihidupkan. / Istilah deepfake lahir di forum internet pada 2017 — sejak itu deteksi palsu menjadi perlombaan tanpa garis akhir. / Bisakah matamu masih membedakan yang asli?

**BAB · 2017 NAMA LAHIR — Satu akun, satu istilah.**

Pada akhir 2017 pengguna forum mempopulerkan kata ‘deepfake’ untuk video tukar wajah dengan deep learning. //
Teknik awalnya memakai autoencoder yang belajar wajah sumber dan target. //
Sebuah istilah internet menjadi nama kategori teknologi global.

**BAB · GENERATOR MAKIN HALUS — Artefak makin mengecil.**

Generator berkembang dari GAN ke model difusi dan reenactment penggerak wajah. //
Bibir, ekspresi, dan kepala kini digerakkan mengikuti audio dengan semakin sinkron. //
Setiap lonjakan kualitas menghapus artefak yang kemarin mudah ditangkap.

**BAB · DETEKTOR BERBURU ARTEFAK — Perlombaan probabilitas.**

Detektor memeriksa kedipan tidak wajar, sinkron bibir-audio, dan tepi wajah yang retak. //
Hasilnya skor probabilitas, bukan kepastian mutlak. //
Detektor terbaik pun tertinggal satu generasi di belakang generator terbaru.

**BAB · VERIFIKASI MENJADI KUNCI — Sumber lebih penting dari mata.**

Tanda asal konten (provenance) dan cek sumber kini sama pentingnya dengan deteksi visual. //
Literasi media mengajarkan memeriksa asal sebelum menyimpulkan. //
Mata manusia bukan lagi alat verifikasi yang cukup.

**VONIS/JAWABAN — Mata bukan lagi bukti.**

Generator dan detektor berlari beriringan tanpa garis akhir yang pasti. //
Di era deepfake, sumber konten sama berharganya dengan isinya.

**SESUDAHNYA — Regulasi dan watermark berkembang.**

Standar provenance konten dan kewajiban label sintetis sedang dibangun berbagai yurisdiksi. //
Wajah pinjaman mesin itu kini harus membawa labelnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Deepfake
- Detektor artefak
- Video dan audio daring
- Artefak tepi wajah
- GAN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
