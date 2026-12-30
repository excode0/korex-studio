# Blockchain — Buku Besar yang Salinannya di Mana-mana

Blockchain adalah buku besar terdistribusi yang terdiri dari blok-blok berisi transaksi, dihubungkan berurutan melalui hash kriptografis blok sebelumnya (dengan pohon Merkle untuk transaksi di dalamnya). Salinan struktur itu disimpan banyak node dan perubahan diterima melalui mekanisme konsensus jaringan — bukan oleh satu admin — sehingga catatan lama praktis sulit diubah sepihak. Makalah Nakamoto 2008 memperkenalkannya sebagai fondasi Bitcoin, dan konsepnya kini dipakai lebih luas dari mata uang kripto.

Hook: Bayangkan buku yang halamannya tidak bisa dirobek, dan semua orang memegang salinannya. Mengubah satu baris butuh kesepakatan bersama — halaman baru dijahit ke yang lama dengan sidik jari digitalnya. Itulah blockchain Nakamoto 2008. Bisakah satu orang mengubah masa lalu sendirian?

Status: Makalah ‘Bitcoin: A Peer-to-Peer Electronic Cash System’ terbit 2008; mekanisme konsensus bervariasi antar-jaringan (PoW, PoS, dan lainnya).

Peringatan konten: Konten edukasi buku besar terdistribusi. Blockchain dijelaskan sebagai teknologi catatan, bukan ajakan investasi aset kripto.

### 02. BAB · BUKU YANG TIDAK BISA DIROBEK — Hapus satu, semua ketahuan. — Halaman dirantai hash

**Narasi VO**

Setiap blok berisi hash kriptografis blok tepat di depannya.
Mengubah satu baris lama akan merusak seluruh rantai sesudahnya.
Memalsukan sejarah berarti menulis ulang semua salinan sekaligus.

**Arahan visual**

 Foto nyata: TOKOH · SATOSHI NAKAMOTO (Fekist).

### 03. BAB · SALINAN DI MANA-MANA — Tidak ada admin tunggal. — Node terdistribusi

**Narasi VO**

Ribuan komputer menyimpan salinan buku besar yang sama.
Untuk menambahkan halaman baru, jaringan harus mencapai kesepakatan konsensus.
Tidak ada satu server pun yang bisa memerintahkannya berubah sendirian.

**Arahan visual**

 Foto nyata: TOKOH · SATOSHI NAKAMOTO (Fekist).

### 04. BAB · 2008 SEORANG NAKAMOTO — Proposal yang mengubah keuangan digital. — Makalah sembilan halaman

**Narasi VO**

Pada 2008 makalah ‘Bitcoin: A Peer-to-Peer Electronic Cash System’ diunggah ke mailing list.
Penulisnya memakai nama samaran Satoshi Nakamoto dan tidak pernah mengungkap identitasnya.
Struktur blok berantai dalam makalah itu adalah blockchain modern.

**Arahan visual**

 Foto nyata: TOKOH · SATOSHI NAKAMOTO (Fekist).

### 05. BAB · LEBIH DARI MATA UANG — Aset digital sampai rantai pasok. — Aplikasi catatan

**Narasi VO**

Teknologi yang sama dipakai untuk catatan aset, sertifikat, dan rantai pasok.
Sebagian jaringan memakai bukti kepemilikan (proof-of-stake) bukan penambangan.
Blockchain kini adalah pola buku besar, bukan hanya nama satu koin.

**Arahan visual**

 Foto nyata: TOKOH · SATOSHI NAKAMOTO (Fekist).

### 06. VONIS/JAWABAN — Buku besar tanpa pustakawan tunggal. — Buku Besar Terdistribusi

**Narasi VO**

Blok dirantai hash dan disepakati jaringan — mengubah masa lalu praktis mustahil sepihak.
Proposal sembilan halaman 2008 itu menjadi pola catatan era internet.

**Arahan visual**



### 07. SESUDAHNYA — Identitas penciptanya tetap misteri. — Sejarah Digital

**Narasi VO**

Siapa Satoshi Nakamoto tetap tidak teridentifikasi resmi sampai hari ini.
Makalahnya yang pendek itu terus dibaca ulang dunia.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Blockchain (ensiklopedia)
  https://en.wikipedia.org/wiki/Blockchain
- **Wikipedia EN** — Satoshi Nakamoto (ensiklopedia)
  https://en.wikipedia.org/wiki/Satoshi_Nakamoto
- **Bitcoin.org** — Bitcoin white paper — bitcoin.org (resmi)
  https://bitcoin.org/bitcoin.pdf


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±82 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±11 dtk — BAB · BUKU YANG TIDAK BISA DIROBEK — Hapus satu, semua ketahuan.
- ±11 dtk — BAB · SALINAN DI MANA-MANA — Tidak ada admin tunggal.
- ±14 dtk — BAB · 2008 SEORANG NAKAMOTO — Proposal yang mengubah keuangan digital.
- ±12 dtk — BAB · LEBIH DARI MATA UANG — Aset digital sampai rantai pasok.
- ±10 dtk — VONIS/JAWABAN — Buku besar tanpa pustakawan tunggal.
- ±7 dtk — SESUDAHNYA — Identitas penciptanya tetap misteri.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Bayangkan buku yang halamannya tidak bisa dirobek, dan semua orang memegang salinannya. / Mengubah satu baris butuh kesepakatan bersama — halaman baru dijahit ke yang lama dengan sidik jari digitalnya. / Itulah blockchain Nakamoto 2008. / Bisakah satu orang mengubah masa lalu sendirian?

**BAB · BUKU YANG TIDAK BISA DIROBEK — Hapus satu, semua ketahuan.**

Setiap blok berisi hash kriptografis blok tepat di depannya. //
Mengubah satu baris lama akan merusak seluruh rantai sesudahnya. //
Memalsukan sejarah berarti menulis ulang semua salinan sekaligus.

**BAB · SALINAN DI MANA-MANA — Tidak ada admin tunggal.**

Ribuan komputer menyimpan salinan buku besar yang sama. //
Untuk menambahkan halaman baru, jaringan harus mencapai kesepakatan konsensus. //
Tidak ada satu server pun yang bisa memerintahkannya berubah sendirian.

**BAB · 2008 SEORANG NAKAMOTO — Proposal yang mengubah keuangan digital.**

Pada 2008 makalah ‘Bitcoin: A Peer-to-Peer Electronic Cash System’ diunggah ke mailing list. //
Penulisnya memakai nama samaran Satoshi Nakamoto dan tidak pernah mengungkap identitasnya. //
Struktur blok berantai dalam makalah itu adalah blockchain modern.

**BAB · LEBIH DARI MATA UANG — Aset digital sampai rantai pasok.**

Teknologi yang sama dipakai untuk catatan aset, sertifikat, dan rantai pasok. //
Sebagian jaringan memakai bukti kepemilikan (proof-of-stake) bukan penambangan. //
Blockchain kini adalah pola buku besar, bukan hanya nama satu koin.

**VONIS/JAWABAN — Buku besar tanpa pustakawan tunggal.**

Blok dirantai hash dan disepakati jaringan — mengubah masa lalu praktis mustahil sepihak. //
Proposal sembilan halaman 2008 itu menjadi pola catatan era internet.

**SESUDAHNYA — Identitas penciptanya tetap misteri.**

Siapa Satoshi Nakamoto tetap tidak teridentifikasi resmi sampai hari ini. //
Makalahnya yang pendek itu terus dibaca ulang dunia.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Satoshi Nakamoto
- Blok dan hash rantai
- Jaringan node global
- Rantai hash antarblok
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
