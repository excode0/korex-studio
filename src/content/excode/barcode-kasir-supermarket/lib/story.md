# Barcode Supermarket — Garis Hitam yang Menyimpan Angka

Barcode UPC pada kemasan supermarket adalah representasi angka produk dalam pola perbedaan lebar garis hitam dan celah putihnya. Pemindai kasir menyinari pola itu dengan laser dan mengukur pantulan cahaya dari garis dan celah untuk menerjemahkannya kembali menjadi dua belas digit angka, termasuk satu digit cek pengaman yang memvalidasi pembacaan. Basis data toko kemudian mencocokkan nomor itu dengan nama produk dan harganya sehingga belanjaanmu terdaftar dalam sekejap di kasir.

Hook: Garis hitam menyimpan angka. Barcode kasir adalah pola garis yang diubah pemindai menjadi nomor harga barang belanjaanmu.

Status: Penjelasan struktur UPC umum; sistem pembayaran toko di belakangnya bervariasi per jaringan ritel.

Peringatan konten: Pembahasan teknologi ritel umum; contoh jumlah digit merujuk format UPC-A yang dominan.

### 02. BAB · LEBAR GARIS BERARTI ANGKA — Hitam putih berbicara. — Pola UPC

**Narasi VO**

Barcode UPC adalah deretan garis hitam dan celah putih dengan lebar-lebar berbeda yang teratur.
Setiap digit produk diterjemahkan menjadi pola empat garis dan celah di dalam bloknya.
Lebar pola inilah seluruh pesan yang disimpan kemasan produk sejak dari pabriknya.

**Arahan visual**



### 03. BAB · LASER MENGUKUR PANTULAN — Cahaya bercerita lebar. — Pemindaian kasir

**Narasi VO**

Pemindai kasir menyapu permukaan barcode dengan sinar laser yang bergerak cepat melintasinya.
Garis hitam memantulkan sedikit cahaya sementara celah putih memantulkan banyak ke sensornya.
Perbedaan pantulan itulah yang diubah pemindai menjadi urutan digit produknya.

**Arahan visual**



### 04. BAB · DIGIT TERAKHIR MENJAGA — Salah baca ketahuan. — Checksum UPC

**Narasi VO**

Digit kedua belas dari UPC adalah angka cek yang dihitung dari sebelas digit sebelumnya.
Pemindai memverifikasi hasil hitungan itu sebelum menerima pembacaan sebagai sah.
Satu garis meleset saja membuat digit cek gagal dan pemindaian diulang otomatis.

**Arahan visual**



### 05. BAB · NOMOR MENJADI HARGA — Dari pindai ke total. — Basis data toko

**Narasi VO**

Nomor produk hasil pindai dicocokkan seketika dengan basis data nama dan harga toko itu.
Nama barang dan harganya muncul di layar kasir dalam sepersekian detik saja.
Seluruh deretan belanjaanmu menjadi total yang siap dibayar pada akhir antrean.

**Arahan visual**



### 06. VONIS/JAWABAN — Garis hitam adalah nomor produk. — Teknologi ritel

**Narasi VO**

Lebar garis dan celah diterjemahkan laser menjadi dua belas digit.
Digit cek menjaga setiap pindaian dari salah baca.

**Arahan visual**



### 07. SESUDAHNYA — Kasir membaca tanpa mengetik. — Supermarket

**Narasi VO**

Nomor di kemasan membawa nama dan harga dari basis data toko.
Sepersekian detik pindaian menggantikan pengetikan manual.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Universal Product Code (ensiklopedia)
  https://en.wikipedia.org/wiki/Universal_Product_Code
- **Wikipedia EN** — Barcode reader (ensiklopedia)
  https://en.wikipedia.org/wiki/Barcode_reader
- **GS1** — GS1 barcode standards (resmi)
  https://www.gs1.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±81 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±16 dtk — BAB · LEBAR GARIS BERARTI ANGKA — Hitam putih berbicara.
- ±14 dtk — BAB · LASER MENGUKUR PANTULAN — Cahaya bercerita lebar.
- ±15 dtk — BAB · DIGIT TERAKHIR MENJAGA — Salah baca ketahuan.
- ±15 dtk — BAB · NOMOR MENJADI HARGA — Dari pindai ke total.
- ±7 dtk — VONIS/JAWABAN — Garis hitam adalah nomor produk.
- ±7 dtk — SESUDAHNYA — Kasir membaca tanpa mengetik.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Garis hitam menyimpan angka. / Barcode kasir adalah pola garis yang diubah pemindai menjadi nomor harga barang belanjaanmu.

**BAB · LEBAR GARIS BERARTI ANGKA — Hitam putih berbicara.**

Barcode UPC adalah deretan garis hitam dan celah putih dengan lebar-lebar berbeda yang teratur. //
Setiap digit produk diterjemahkan menjadi pola empat garis dan celah di dalam bloknya. //
Lebar pola inilah seluruh pesan yang disimpan kemasan produk sejak dari pabriknya.

**BAB · LASER MENGUKUR PANTULAN — Cahaya bercerita lebar.**

Pemindai kasir menyapu permukaan barcode dengan sinar laser yang bergerak cepat melintasinya. //
Garis hitam memantulkan sedikit cahaya sementara celah putih memantulkan banyak ke sensornya. //
Perbedaan pantulan itulah yang diubah pemindai menjadi urutan digit produknya.

**BAB · DIGIT TERAKHIR MENJAGA — Salah baca ketahuan.**

Digit kedua belas dari UPC adalah angka cek yang dihitung dari sebelas digit sebelumnya. //
Pemindai memverifikasi hasil hitungan itu sebelum menerima pembacaan sebagai sah. //
Satu garis meleset saja membuat digit cek gagal dan pemindaian diulang otomatis.

**BAB · NOMOR MENJADI HARGA — Dari pindai ke total.**

Nomor produk hasil pindai dicocokkan seketika dengan basis data nama dan harga toko itu. //
Nama barang dan harganya muncul di layar kasir dalam sepersekian detik saja. //
Seluruh deretan belanjaanmu menjadi total yang siap dibayar pada akhir antrean.

**VONIS/JAWABAN — Garis hitam adalah nomor produk.**

Lebar garis dan celah diterjemahkan laser menjadi dua belas digit. //
Digit cek menjaga setiap pindaian dari salah baca.

**SESUDAHNYA — Kasir membaca tanpa mengetik.**

Nomor di kemasan membawa nama dan harga dari basis data toko. //
Sepersekian detik pindaian menggantikan pengetikan manual.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Pemindai laser kasir
- Digit cek UPC
- Kasir supermarket
- Basis data harga toko
- UPC
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
