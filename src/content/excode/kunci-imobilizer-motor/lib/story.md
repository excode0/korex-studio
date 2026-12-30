# Kunci Imobilizer Motor — Chip yang Berbicara dengan ECU

Sepeda motor modern yang dilengkapi sistem imobilizer tidak lagi dinyalakan semata-mata oleh kunci logam fisik yang cocok dengan silinder kuncinya. Di dalam kepala kunci motornya tertanam chip transponder pasif kecil tanpa baterai yang berisi kode identifikasi uniknya. Ketika kunci dimasukkan dan diputar, antena cincin kumparan di sekitar silinder kunci itu menginduksi daya listrik kecil ke chip transponder tersebut melalui medan magnetnya, dan chip itu membalas menstransmisikan kode identifikasinya kembali secara radio ke ECU sepeda motor. Hanya bila kode yang diterima ECU cocok dengan kode terdaftar di memorinya, sistem pengapian dan injeksi bahan bakar motor diizinkan hidup oleh ECU-nya, mencegah pencuri yang menduplikasi kunci logam fisik saja tanpa chip transponder yang cocok dari dapat menyalakan sepeda motor tersebut sama sekali.

Hook: Chip di kunci motor menolak pencuri bodongnya. Imobilizer menukar kode radio transponder kuncimu dengan ECU sebelum motor hidup.

Status: Penjelasan imobilizer transponder motor umum; kode rolling dan rolling code bervariasi produsen sepeda motor dan sistem pengamanannya.

Peringatan konten: Keselamatan motor umum; kunci cadangan imobilizer harus diprogramkan kode transpondernya ke ECU oleh dealer resmi sebelum dapat dipakai menyalakan sepeda motornya.

### 02. BAB · KUNCI LOGAM SAJA TAK CUKUP — Chip tetap ditagih. — Silinder cocok fisik

**Narasi VO**

Memutar kunci logam sepeda motor modern yang cocok bentuknya dengan silinder kuncinya saja tidak lagi cukup untuk menyalakan mesin motor tersebut sama sekali.
Di kepala kuncinya tertanam chip transponder pasif tanpa baterai yang berisi kode identifikasi uniknya yang harus dibaca ECU terlebih dahulu.
Syarat chip itulah gerbang kedua yang membuat duplikasi kunci logam fisik saja tidak berguna bagi pencuri sepeda motor modern.

**Arahan visual**



### 03. BAB · ANTENA MENGINDUKSI CHIP PASIF — Daya tanpa baterai chip. — Cincin kumparan silinder kunci

**Narasi VO**

Antena cincin kumparan di sekitar silinder kunci motor itu menghasilkan medan magnet induksi ketika kunci dimasukkan dan diputar pengendaranya di sana.
Medan magnet induksi itulah yang menginduksi daya listrik kecil ke chip transponder pasif tanpa baterai di dalam kepala kunci motornya itu.
Induksi tanpa kontak itulah yang menghidupkan chip kunci untuk membalas kode identifikasi uniknya secara radio ke ECU motornya.

**Arahan visual**



### 04. BAB · KODE COCOK ECU MENGIZINKAN — Injeksi bahan bakar boleh. — Pengapian dihidupkan sistem

**Narasi VO**

Chip transponder yang terinduksi itu membalas menstransmisikan kode identifikasi uniknya kembali ke antena cincin imobilizer motornya secara radio.
ECU sepeda motor membandingkan kode yang diterima itu dengan kode-kode terdaftar di memorinya dan hanya mengizinkan pengapian dan injeksi bahan bakar hidup bila cocok.
Pencocokan kode itulah gerbang elektronik yang menentukan apakah sepeda motor modern penggunanya boleh menyala sama sekali pada pagi harinya.

**Arahan visual**



### 05. BAB · DUPLIKASI LOGAM TANPA CHIP GAGAL — Motor tetap mati total. — Pencuri kunci palsu

**Narasi VO**

Pencuri sepeda motor yang berhasil membuat duplikasi kunci logam fisik yang cocok silindernya saja tetap tidak dapat menyalakan mesin motor tersebut sama sekali.
Tanpa chip transponder berkode identifikasi yang cocok terdaftar di ECU motornya, sistem pengapian dan injeksinya menolak hidup total selamanya.
Kegagalan duplikasi logam itulah nilai keamanan imobilizer yang membuat pencurian sepeda motor modern jauh lebih sulit bagi para pencurinya.

**Arahan visual**



### 06. VONIS/JAWABAN — Kode radio chip kecil gerbang pengapian motornya. — Keamanan motor

**Narasi VO**

Chip transponder tanpa baterai di kepala kunci motor diinduksi daya oleh antena cincin kumparan silinder kuncinya membalas kode identifikasi uniknya secara radio ke ECU motor yang hanya mengizinkan sistem pengapian dan injeksi bahan bakarnya hidup bila kode itu cocok terdaftar di memorinya.
Duplikasi kunci logam fisik saja tanpa chip transponder berkode cocok membuat sepeda motor modern tetap mati total tidak dapat dicuri dengan kunci palsu sekalipun.

**Arahan visual**



### 07. SESUDAHNYA — Kunci motor yang berbicara radio dengan otaknya. — Sepeda motor modern

**Narasi VO**

Kepala kunci sepeda motormu berisi chip pasif yang berbicara kode identifikasi radio dengan ECU-nya setiap kali diputar pengendaranya di silinder kunci.
Tanpa percakapan kode yang cocok itu sepeda motor modern penggunanya tidak akan pernah menyala sama sekali meski kuncinya logamnya cocok sempurna.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Immobilizer (ensiklopedia)
  https://en.wikipedia.org/wiki/Immobiliser
- **Wikipedia EN** — Transponder (ensiklopedia)
  https://en.wikipedia.org/wiki/Transponder
- **Britannica** — Motorcycle security — Britannica (berita)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±152 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±26 dtk — BAB · KUNCI LOGAM SAJA TAK CUKUP — Chip tetap ditagih.
- ±25 dtk — BAB · ANTENA MENGINDUKSI CHIP PASIF — Daya tanpa baterai chip.
- ±25 dtk — BAB · KODE COCOK ECU MENGIZINKAN — Injeksi bahan bakar boleh.
- ±25 dtk — BAB · DUPLIKASI LOGAM TANPA CHIP GAGAL — Motor tetap mati total.
- ±27 dtk — VONIS/JAWABAN — Kode radio chip kecil gerbang pengapian motornya.
- ±17 dtk — SESUDAHNYA — Kunci motor yang berbicara radio dengan otaknya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Chip di kunci motor menolak pencuri bodongnya. / Imobilizer menukar kode radio transponder kuncimu dengan ECU sebelum motor hidup.

**BAB · KUNCI LOGAM SAJA TAK CUKUP — Chip tetap ditagih.**

Memutar kunci logam sepeda motor modern yang cocok bentuknya dengan silinder kuncinya saja tidak lagi cukup untuk menyalakan mesin motor tersebut sama sekali. //
Di kepala kuncinya tertanam chip transponder pasif tanpa baterai yang berisi kode identifikasi uniknya yang harus dibaca ECU terlebih dahulu. //
Syarat chip itulah gerbang kedua yang membuat duplikasi kunci logam fisik saja tidak berguna bagi pencuri sepeda motor modern.

**BAB · ANTENA MENGINDUKSI CHIP PASIF — Daya tanpa baterai chip.**

Antena cincin kumparan di sekitar silinder kunci motor itu menghasilkan medan magnet induksi ketika kunci dimasukkan dan diputar pengendaranya di sana. //
Medan magnet induksi itulah yang menginduksi daya listrik kecil ke chip transponder pasif tanpa baterai di dalam kepala kunci motornya itu. //
Induksi tanpa kontak itulah yang menghidupkan chip kunci untuk membalas kode identifikasi uniknya secara radio ke ECU motornya.

**BAB · KODE COCOK ECU MENGIZINKAN — Injeksi bahan bakar boleh.**

Chip transponder yang terinduksi itu membalas menstransmisikan kode identifikasi uniknya kembali ke antena cincin imobilizer motornya secara radio. //
ECU sepeda motor membandingkan kode yang diterima itu dengan kode-kode terdaftar di memorinya dan hanya mengizinkan pengapian dan injeksi bahan bakar hidup bila cocok. //
Pencocokan kode itulah gerbang elektronik yang menentukan apakah sepeda motor modern penggunanya boleh menyala sama sekali pada pagi harinya.

**BAB · DUPLIKASI LOGAM TANPA CHIP GAGAL — Motor tetap mati total.**

Pencuri sepeda motor yang berhasil membuat duplikasi kunci logam fisik yang cocok silindernya saja tetap tidak dapat menyalakan mesin motor tersebut sama sekali. //
Tanpa chip transponder berkode identifikasi yang cocok terdaftar di ECU motornya, sistem pengapian dan injeksinya menolak hidup total selamanya. //
Kegagalan duplikasi logam itulah nilai keamanan imobilizer yang membuat pencurian sepeda motor modern jauh lebih sulit bagi para pencurinya.

**VONIS/JAWABAN — Kode radio chip kecil gerbang pengapian motornya.**

Chip transponder tanpa baterai di kepala kunci motor diinduksi daya oleh antena cincin kumparan silinder kuncinya membalas kode identifikasi uniknya secara radio ke ECU motor yang hanya mengizinkan sistem pengapian dan injeksi bahan bakarnya hidup bila kode itu cocok terdaftar di memorinya. //
Duplikasi kunci logam fisik saja tanpa chip transponder berkode cocok membuat sepeda motor modern tetap mati total tidak dapat dicuri dengan kunci palsu sekalipun.

**SESUDAHNYA — Kunci motor yang berbicara radio dengan otaknya.**

Kepala kunci sepeda motormu berisi chip pasif yang berbicara kode identifikasi radio dengan ECU-nya setiap kali diputar pengendaranya di silinder kunci. //
Tanpa percakapan kode yang cocok itu sepeda motor modern penggunanya tidak akan pernah menyala sama sekali meski kuncinya logamnya cocok sempurna.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Chip transponder kunci imobilizer
- Antena cincin imobilizer
- Sepeda motor imobilizer modern
- Kode identifikasi transponder
- ECU
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
