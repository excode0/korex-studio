# Chip E-Passport — Paspor yang Berbicara Tanpa Suara

E-passport atau paspor elektronik menyematkan chip RFID pasif di sampulnya yang menyimpan data halaman biodata pemilik — nama, foto wajah digital, dan nomor dokumen — beserta tanda tangan kriptografis negara penerbit. Petugas perlintasan membaca chip tanpa kontak melalui pembaca NFC dan memverifikasi tanda tangan itu terhadap sertifikat negara penerbit dalam infrastruktur ICAO PKD, sehingga perubahan data chip dapat dideteksi. Chip bersifat pasif tanpa baterai dan hanya aktif dipicu medan pembaca jarak dekat.

Hook: Paspor menyimpan data di chip. Chip e-passport menyimpan identitasmu yang ditandatangani digital oleh negara penerbitnya.

Status: Penjelasan ICAO Doc 9303 umum; fitur keamanan lanjutan seperti BAC atau EAC bervariasi per negara penerbit.

Peringatan konten: Pembahasan dokumen perjalanan resmi; contoh verifikasi bersifat edukasi umum tentang dokumen sah milik sendiri.

### 02. BAB · LEMBAR BISA DIPALSUKAN — Tinta tak cukup bukti. — Masalah kertas

**Narasi VO**

Paspor kertas murni bergantung pada tinta, hologram, dan keahlian pemeriksa manusia di loket.
Pemalsuan yang rapi dapat lolos dari mata tanpa bantuan mesin verifikasi.
Chip elektronik lahir untuk memberi paspor bukti kriptografis yang tidak bisa ditiru tinta.

**Arahan visual**



### 03. BAB · CHIP TANPA BATERAI — Menyala oleh pembaca. — RFID pasif

**Narasi VO**

Chip di sampul paspor tidak memiliki baterai maupun sumber daya sendiri.
Ia hanya aktif sesaat ketika medan magnet pembaca NFC berada sangat dekat dengannya.
Karena pasif, data di dalamnya tidak terus-menerus disiarkan ke sekeliling pemegangnya.

**Arahan visual**



### 04. BAB · DITANDATANGANI NEGARA — Asli atau berubah ketahuan. — Tanda tangan digital

**Narasi VO**

Data biodata di chip ditandatangani secara kriptografis oleh otoritas penerbit paspor itu.
Petugas memverifikasi tanda tangan tersebut terhadap sertifikat negara penerbit lewat infrastruktur ICAO.
Satu perubahan data pun membuat tanda tangan gagal dan pemalsuan terdeteksi.

**Arahan visual**



### 05. BAB · DIBACA TANPA SENTUH — Detik, bukan menit. — Perlintasan otomatis

**Narasi VO**

Gerbang otomatis membaca chip, memotret wajah, dan mencocokkannya dalam hitungan detik.
Pemeriksaan manual tetap tersedia untuk dokumen yang gagal verifikasi otomatis.
Kecepatan gerbang modern berutang pada kecepatan pembacaan chip tanpa kontak itu.

**Arahan visual**



### 06. VONIS/JAWABAN — Paspor kini membawa buktinya sendiri. — Dokumen ICAO

**Narasi VO**

Chip pasif menyimpan data biodata bertanda tangan negara.
Verifikasi kriptografis menggantikan tebakan mata manusia.

**Arahan visual**



### 07. SESUDAHNYA — Identitas yang terverifikasi mesin. — Perlintasan dunia

**Narasi VO**

Setiap perlintasan adalah pemeriksaan tanda tangan digital lintas negara.
Kertas tetap ada, kini didukung bukti elektronik.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Electronic passport (ensiklopedia)
  https://en.wikipedia.org/wiki/Electronic_passport
- **ICAO** — ICAO Doc 9303 (resmi)
  https://www.icao.int/
- **Britannica** — Passport — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±75 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±15 dtk — BAB · LEMBAR BISA DIPALSUKAN — Tinta tak cukup bukti.
- ±14 dtk — BAB · CHIP TANPA BATERAI — Menyala oleh pembaca.
- ±14 dtk — BAB · DITANDATANGANI NEGARA — Asli atau berubah ketahuan.
- ±13 dtk — BAB · DIBACA TANPA SENTUH — Detik, bukan menit.
- ±6 dtk — VONIS/JAWABAN — Paspor kini membawa buktinya sendiri.
- ±7 dtk — SESUDAHNYA — Identitas yang terverifikasi mesin.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Paspor menyimpan data di chip. / Chip e-passport menyimpan identitasmu yang ditandatangani digital oleh negara penerbitnya.

**BAB · LEMBAR BISA DIPALSUKAN — Tinta tak cukup bukti.**

Paspor kertas murni bergantung pada tinta, hologram, dan keahlian pemeriksa manusia di loket. //
Pemalsuan yang rapi dapat lolos dari mata tanpa bantuan mesin verifikasi. //
Chip elektronik lahir untuk memberi paspor bukti kriptografis yang tidak bisa ditiru tinta.

**BAB · CHIP TANPA BATERAI — Menyala oleh pembaca.**

Chip di sampul paspor tidak memiliki baterai maupun sumber daya sendiri. //
Ia hanya aktif sesaat ketika medan magnet pembaca NFC berada sangat dekat dengannya. //
Karena pasif, data di dalamnya tidak terus-menerus disiarkan ke sekeliling pemegangnya.

**BAB · DITANDATANGANI NEGARA — Asli atau berubah ketahuan.**

Data biodata di chip ditandatangani secara kriptografis oleh otoritas penerbit paspor itu. //
Petugas memverifikasi tanda tangan tersebut terhadap sertifikat negara penerbit lewat infrastruktur ICAO. //
Satu perubahan data pun membuat tanda tangan gagal dan pemalsuan terdeteksi.

**BAB · DIBACA TANPA SENTUH — Detik, bukan menit.**

Gerbang otomatis membaca chip, memotret wajah, dan mencocokkannya dalam hitungan detik. //
Pemeriksaan manual tetap tersedia untuk dokumen yang gagal verifikasi otomatis. //
Kecepatan gerbang modern berutang pada kecepatan pembacaan chip tanpa kontak itu.

**VONIS/JAWABAN — Paspor kini membawa buktinya sendiri.**

Chip pasif menyimpan data biodata bertanda tangan negara. //
Verifikasi kriptografis menggantikan tebakan mata manusia.

**SESUDAHNYA — Identitas yang terverifikasi mesin.**

Setiap perlintasan adalah pemeriksaan tanda tangan digital lintas negara. //
Kertas tetap ada, kini didukung bukti elektronik.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Chip RFID pasif
- Infrastruktur PKD ICAO
- Pos pemeriksaan imigrasi
- Dokumen ICAO 9303
- ICAO
- NFC
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
