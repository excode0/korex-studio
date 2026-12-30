# Token — Cara ChatGPT Memotong Kata

Model bahasa besar modern memproses teks sebagai urutan token yang dihasilkan tokenizer, umumnya dengan algoritma subword (mis. byte-pair encoding): kata umum menjadi satu-dua token, kata langka terpotong lebih kecil, dan sebagai perkiraan kasar satu token bahasa Inggris sekitar empat karakter. Arsitektur transformer (2017, ‘Attention Is All You Need’) membaca seluruh urutan token sekaligus lewat attention, dan generasi teks dilakukan dengan memprediksi token berikutnya secara autoregresif berulang kali.

Hook: Saat kamu mengetik ke ChatGPT, teksmu tidak masuk sebagai kata utuh. Ia dipotong menjadi token — kepingan kata, suku kata, bahkan potongan huruf. Model besar seperti GPT lalu menebak token berikutnya satu per satu, jutaan kali, sampai kalimatmu selesai dari tebakan beruntun itu.

Status: Tokenisasi BPE dan transformer 2017 adalah fondasi LLM modern yangmapan; perkiraan empat karakter per token adalah pedoman kasar bahasa Inggris.

Peringatan konten: Konten edukasi model bahasa. Tokenisasi dijelaskan sebagai mekanisme teknis, bukan antropomorfisme kesadaran.

### 02. BAB · KATAMU DIPOTONG-POTONG — Keping, bukan kata. — Token subword

**Narasi VO**

Teks masuk dipotong tokenizer menjadi kepingan-kepingan token.
Kata populer sering satu token; kata asing terbelah lebih kecil.
Model tidak pernah melihat huruf-hurufmu secara utuh sejak titik ini.

**Arahan visual**



### 03. BAB · TRANSFORMER MEMBACA SEKALIAN — Seluruh konteks sekaligus. — Attention 2017

**Narasi VO**

Arsitektur transformer membaca semua token dalam konteks sekaligus lewat attention.
Setiap token menimbang relevansi token-token lain di sekitarnya.
Makalah 2017 ‘Attention Is All You Need’ meletakkan fondasinya.

**Arahan visual**



### 04. BAB · MENEBak SATU DEMI SATU — Satu token, hasilkan berikutnya. — Autoregresif

**Narasi VO**

Model memprediksi probabilitas token berikutnya dari konteks sejauh ini.
Token terpilih ditambahkan, lalu proses diulang dari awal dengan token baru itu.
Kalimat panjang adalah ribuan tebakan beruntun yang saling mengunci.

**Arahan visual**



### 05. BAB · JENDELA ITU TERBATAS — Memori percakapan dibatasi token. — Context window

**Narasi VO**

Model hanya dapat membaca sejumlah token dalam satu jendela konteks.
Percakapan panjang akhirnya memaksa potongan awal terbuang atau diringkas.
Keterbatasan jumlah token adalah batas keras fisiknya.

**Arahan visual**



### 06. VONIS/JAWABAN — Bahasa diubah jadi kepingan tebakan. — Model Bahasa

**Narasi VO**

Tokenizer memotong teks menjadi token; transformer membaca konteksnya; model menebak berikutnya berulang.
ChatGPT berbicara dengan aritmetika probabilitas, token demi token.

**Arahan visual**



### 07. SESUDAHNYA — Anggaran token menentukan harga. — AI Modern

**Narasi VO**

Biaya dan batas model modern kini dihitung per token.
Kepingan kecil 2017 itu kini adalah satuan ekonomi AI.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Large language model (ensiklopedia)
  https://en.wikipedia.org/wiki/Large_language_model
- **Wikipedia EN** — Transformer (machine learning) (ensiklopedia)
  https://en.wikipedia.org/wiki/Transformer_(machine_learning_model)
- **arXiv** — Attention Is All You Need 2017 (resmi)
  https://arxiv.org/abs/1706.03762


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±78 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±18 dtk — PROLOG — Hook
- ±11 dtk — BAB · KATAMU DIPOTONG-POTONG — Keping, bukan kata.
- ±11 dtk — BAB · TRANSFORMER MEMBACA SEKALIAN — Seluruh konteks sekaligus.
- ±12 dtk — BAB · MENEBak SATU DEMI SATU — Satu token, hasilkan berikutnya.
- ±11 dtk — BAB · JENDELA ITU TERBATAS — Memori percakapan dibatasi token.
- ±8 dtk — VONIS/JAWABAN — Bahasa diubah jadi kepingan tebakan.
- ±7 dtk — SESUDAHNYA — Anggaran token menentukan harga.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Saat kamu mengetik ke ChatGPT, teksmu tidak masuk sebagai kata utuh. / Ia dipotong menjadi token — kepingan kata, suku kata, bahkan potongan huruf. / Model besar seperti GPT lalu menebak token berikutnya satu per satu, jutaan kali, sampai kalimatmu selesai dari tebakan beruntun itu.

**BAB · KATAMU DIPOTONG-POTONG — Keping, bukan kata.**

Teks masuk dipotong tokenizer menjadi kepingan-kepingan token. //
Kata populer sering satu token; kata asing terbelah lebih kecil. //
Model tidak pernah melihat huruf-hurufmu secara utuh sejak titik ini.

**BAB · TRANSFORMER MEMBACA SEKALIAN — Seluruh konteks sekaligus.**

Arsitektur transformer membaca semua token dalam konteks sekaligus lewat attention. //
Setiap token menimbang relevansi token-token lain di sekitarnya. //
Makalah 2017 ‘Attention Is All You Need’ meletakkan fondasinya.

**BAB · MENEBak SATU DEMI SATU — Satu token, hasilkan berikutnya.**

Model memprediksi probabilitas token berikutnya dari konteks sejauh ini. //
Token terpilih ditambahkan, lalu proses diulang dari awal dengan token baru itu. //
Kalimat panjang adalah ribuan tebakan beruntun yang saling mengunci.

**BAB · JENDELA ITU TERBATAS — Memori percakapan dibatasi token.**

Model hanya dapat membaca sejumlah token dalam satu jendela konteks. //
Percakapan panjang akhirnya memaksa potongan awal terbuang atau diringkas. //
Keterbatasan jumlah token adalah batas keras fisiknya.

**VONIS/JAWABAN — Bahasa diubah jadi kepingan tebakan.**

Tokenizer memotong teks menjadi token; transformer membaca konteksnya; model menebak berikutnya berulang. //
ChatGPT berbicara dengan aritmetika probabilitas, token demi token.

**SESUDAHNYA — Anggaran token menentukan harga.**

Biaya dan batas model modern kini dihitung per token. //
Kepingan kecil 2017 itu kini adalah satuan ekonomi AI.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Tokenizer BPE
- Transformer 2017
- Konteks jendela model
- Prediksi token berikutnya
- AI
- GPT
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
