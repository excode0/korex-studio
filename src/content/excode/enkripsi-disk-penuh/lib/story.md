# Enkripsi Disk Penuh — Seluruh Ponsel Terkunci Sekali Masuk

Enkripsi disk penuh (full-disk encryption) seperti FileVault Apple dan BitLocker Windows mengenkripsi setiap bit penyimpanan perangkat — sistem, aplikasi, dokumen, hingga ruang kosong sekalipun — dengan kunci kriptografis yang diturunkan dari kata sandi atau PIN pemiliknya. Tanpa kata sandi yang benar, data mentah pada chip penyimpanan hanyalah deretan ciphertext yang tidak dapat dibaca siapa pun, termasuk teknisi yang membongkar perangkat secara fisik. Begitu perangkat dibuka dengan kredensial pemiliknya, sistem mendekripsi secara transparan di memori sehingga pengguna tidak merasakan perbedaan apa pun dalam pemakaian sehari-hari.

Hook: Seluruh ponselmu terkunci sekali. Enkripsi disk penuh mengkodekan semua data perangkat di balik satu kata sandi masukmu.

Status: Penjelasan FDE umum FileVault dan BitLocker; model kunci dan pemulihan tiap platform berbeda detailnya.

Peringatan konten: Pembahasan keamanan perangkat umum; simpan kata sandi pemulihan di tempat aman karena kehilangan kunci berarti kehilangan data permanen.

### 02. BAB · CHIP DICURI, DATA BISU — Tanpa sandi tak terbaca. — Pencurian perangkat

**Narasi VO**

Laptop yang dicuri beserta seluruh penyimpanannya sama sekali tidak berguna bagi pencurinya bila terkunci penuh.
Data mentah yang diambil langsung dari chip penyimpanan hanyalah ciphertext acak tanpa kata sandi pemiliknya.
Enkripsi disk penuh mengubah pencurian fisik menjadi masalah yang jauh lebih kecil akibatnya.

**Arahan visual**



### 03. BAB · SEMUA BIT TERKUNCI — Termasuk ruang kosong. — Seluruh penyimpanan

**Narasi VO**

Enkripsi disk penuh mengkodekan sistem, aplikasi, dokumen, dan ruang kosong penyimpanan sekaligus tanpa kecuali.
Tidak ada satu berkas pun yang tertinggal terbuka di sudut chip penyimpanan perangkat pengguna.
Ruang kosong ikut terenkripsi mencegah sisa berkas terhapus yang dapat dipulihkan pencuri data.

**Arahan visual**



### 04. BAB · TRANSPARAN SAAT TERBUKA — Pengguna tak merasakan. — Dekripsi memori

**Narasi VO**

Setelah pemilik membuka perangkat dengan kata sandinya, sistem mendekripsi data secara transparan di memori saja.
Pengguna bekerja seperti biasa tanpa pernah menyadari lapisan enkripsi di bawah seluruh aktivitasnya.
Transparansi itulah yang membuat FDE dapat aktif di miliaran perangkat tanpa mengganggu pemakaian.

**Arahan visual**



### 05. BAB · HILANG KUNCI HILANG SEMUA — Sandi jangan lupa. — Risiko pemulihan

**Narasi VO**

Kunci pemulihan yang hilang berarti seluruh penyimpanan yang terenkripsi hilang permanen bagi pemiliknya sendiri.
Tidak ada jalan belakang universal yang dapat membuka disk terenkripsi tanpa kata sandi pemiliknya yang sah.
Cadangan kunci pemulihan di tempat aman adalah harga dari keamanan sebesar ini.

**Arahan visual**



### 06. VONIS/JAWABAN — Satu sandi mengunci seluruh perangkat. — Keamanan perangkat

**Narasi VO**

Enkripsi disk penuh mengkodekan semua bit penyimpanan termasuk ruang kosong sekalipun.
Tanpa kata sandi pemilik, chip curian hanyalah ciphertext bisu.

**Arahan visual**



### 07. SESUDAHNYA — Dekripsi transparan, proteksi total. — FileVault BitLocker

**Narasi VO**

Pengguna merasakan kecepatan biasa sementara seluruh disk tetap terkunci rapat.
Kunci yang hilang tak dapat ditolong siapa pun di dunia ini.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Full-disk encryption (ensiklopedia)
  https://en.wikipedia.org/wiki/Full-disk_encryption
- **Apple Support** — FileVault — Apple Support (resmi)
  https://support.apple.com/
- **Microsoft Learn** — BitLocker — Microsoft Learn (resmi)
  https://learn.microsoft.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±93 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±18 dtk — BAB · CHIP DICURI, DATA BISU — Tanpa sandi tak terbaca.
- ±17 dtk — BAB · SEMUA BIT TERKUNCI — Termasuk ruang kosong.
- ±17 dtk — BAB · TRANSPARAN SAAT TERBUKA — Pengguna tak merasakan.
- ±17 dtk — BAB · HILANG KUNCI HILANG SEMUA — Sandi jangan lupa.
- ±8 dtk — VONIS/JAWABAN — Satu sandi mengunci seluruh perangkat.
- ±9 dtk — SESUDAHNYA — Dekripsi transparan, proteksi total.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Seluruh ponselmu terkunci sekali. / Enkripsi disk penuh mengkodekan semua data perangkat di balik satu kata sandi masukmu.

**BAB · CHIP DICURI, DATA BISU — Tanpa sandi tak terbaca.**

Laptop yang dicuri beserta seluruh penyimpanannya sama sekali tidak berguna bagi pencurinya bila terkunci penuh. //
Data mentah yang diambil langsung dari chip penyimpanan hanyalah ciphertext acak tanpa kata sandi pemiliknya. //
Enkripsi disk penuh mengubah pencurian fisik menjadi masalah yang jauh lebih kecil akibatnya.

**BAB · SEMUA BIT TERKUNCI — Termasuk ruang kosong.**

Enkripsi disk penuh mengkodekan sistem, aplikasi, dokumen, dan ruang kosong penyimpanan sekaligus tanpa kecuali. //
Tidak ada satu berkas pun yang tertinggal terbuka di sudut chip penyimpanan perangkat pengguna. //
Ruang kosong ikut terenkripsi mencegah sisa berkas terhapus yang dapat dipulihkan pencuri data.

**BAB · TRANSPARAN SAAT TERBUKA — Pengguna tak merasakan.**

Setelah pemilik membuka perangkat dengan kata sandinya, sistem mendekripsi data secara transparan di memori saja. //
Pengguna bekerja seperti biasa tanpa pernah menyadari lapisan enkripsi di bawah seluruh aktivitasnya. //
Transparansi itulah yang membuat FDE dapat aktif di miliaran perangkat tanpa mengganggu pemakaian.

**BAB · HILANG KUNCI HILANG SEMUA — Sandi jangan lupa.**

Kunci pemulihan yang hilang berarti seluruh penyimpanan yang terenkripsi hilang permanen bagi pemiliknya sendiri. //
Tidak ada jalan belakang universal yang dapat membuka disk terenkripsi tanpa kata sandi pemiliknya yang sah. //
Cadangan kunci pemulihan di tempat aman adalah harga dari keamanan sebesar ini.

**VONIS/JAWABAN — Satu sandi mengunci seluruh perangkat.**

Enkripsi disk penuh mengkodekan semua bit penyimpanan termasuk ruang kosong sekalipun. //
Tanpa kata sandi pemilik, chip curian hanyalah ciphertext bisu.

**SESUDAHNYA — Dekripsi transparan, proteksi total.**

Pengguna merasakan kecepatan biasa sementara seluruh disk tetap terkunci rapat. //
Kunci yang hilang tak dapat ditolong siapa pun di dunia ini.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kunci enkripsi disk
- Chip penyimpanan terenkripsi
- Laptop dan ponsel pengguna
- FileVault dan BitLocker
- FDE
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
