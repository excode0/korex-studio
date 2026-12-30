# Adaptor Switching Power — Tegangan Tinggi Dipotong Cepat

Adaptor laptop modern adalah catu daya mode sakelar yang tidak memakai transformator baja berat seperti adaptor linear jadul. Sirkuitnya pertama menyearahkan tegangan AC jaringan yang tinggi menjadi DC bertegangan tinggi, kemudian transistor sakelarnya memotong-motongnya ribuan hingga ratusan ribu kali per detik melalui transformator ferit kecil yang efisien. Pemotongan frekuensi tinggi itulah yang memungkinkan transformatornya berukuran mungil dan ringan sekaligus menghasilkan tegangan DC rendah yang diatur presisi untuk baterai dan sistem laptop penggunanya setiap hari dengan efisiensi yang jauh lebih tinggi daripada adaptor linear lama yang panas dan berat.

Hook: Dipotong ribuan kali semenit. Adaptor switching mengubah tegangan jaringanmu menjadi DC stabil laptop dengan pemotongan frekuensinya.

Status: Penjelasan SMPS adaptor umum; frekuensi switching dan efisiensi bervariasi desain adaptor laptop dan pengisi cepatnya.

Peringatan konten: Keselamatan adaptor umum; adaptor switching yang berdengung keras atau berbau terbakar sebaiknya segera dicabut dan diganti yang bersertifikat resmi.

### 02. BAB · AC DISEARAHTKAN DULU TINGGI — DC kasar bertegangan tinggi. — Penyearah jembatan dioda

**Narasi VO**

Di gerbang adaptor switching laptop, tegangan arus bolak-balik jaringan listrik rumah pertama disearahkan jembatan diodanya menjadi DC kasar bertegangan tinggi.
DC berdenyut bertegangan tinggi itulah bahan mentah yang akan dipotong-potong transistor sakelarnya menjadi energi yang dapat diturunkan.
Penyearahan awal itulah tahap pertama seluruh rantai konversi switching adaptor laptop modern penggunanya yang mungil itu.

**Arahan visual**



### 03. BAB · DIPOTONG RIBUAN KALI SEDETIK — Ferit mungil menerima potongan. — Transistor sakelar bekerja

**Narasi VO**

Transistor sakelar adaptor itu kemudian memotong-motong DC bertegangan tinggi tersebut ribuan hingga ratusan ribu kali setiap detiknya secara elektronik.
Pemotongan frekuensi tinggi itulah yang memungkinkan transformator ferit mungilnya menurunkan tegangan secara efisien tanpa bobot baja raksasa adaptor linear lama.
Transformator ferit mungil itulah alasan adaptor switching laptop jauh lebih ringan dan kecil daripada adaptor linear pendahulunya yang panas.

**Arahan visual**



### 04. BAB · DISEARAHKAN LAGI RENDAH STABIL — Umpan balik menjaga terus. — Tegangan laptop tepat

**Narasi VO**

Setelah diturunkan transformator feritnya, tegangan potongan itu disearahkan kembali menjadi DC rendah yang diatur presisi untuk laptop penggunanya.
Sirkuit umpan balik adaptor terus memantau tegangan keluarnya itu menyesuaikan lebar denyutnya agar tetap stabil pada nilai nominal laptopnya.
Pengaturan umpan balik itulah yang membuat adaptor switching menghasilkan DC bersih yang aman bagi baterai dan sistem laptop penggunanya.

**Arahan visual**



### 05. BAB · RINGAN DINGIN EFISIEN TINGGI — Linear lama panas berat. — Kelebihan mode sakelar

**Narasi VO**

Efisiensi pemotongan frekuensi tinggi membuat adaptor switching hanya membuang sedikit energi sebagai panas dibandingkan adaptor linear jadul yang berat dan panas.
Dingin dan ringannya adaptor switching laptop modern itulah hasil langsung dari arsitektur pemotongan ribuan kali per detiknya itu di batu bata hitam pengisinya.
Adaptor switching yang ringan dan dingin itu menjadi sumber tenaga andal seluruh laptop modern penggunanya di mana pun ia bekerja.

**Arahan visual**



### 06. VONIS/JAWABAN — Dipotong ribuan kali menjadi ringan dan efisien. — Catu daya switching

**Narasi VO**

Adaptor switching pertama menyearahkan tegangan jaringan menjadi DC tinggi kemudian transistornya memotongnya ribuan hingga ratusan ribu kali per detik ke transformator ferit mungil yang menurunkannya menjadi DC rendah diatur stabil untuk laptop penggunanya.
Efisiensi pemotongan frekuensi tinggi itulah yang membuat adaptor laptop modern ringan, dingin, dan kecil dibandingkan adaptor linear lama yang panas dan berat.

**Arahan visual**



### 07. SESUDAHNYA — Batu bata hitam pemotong listrik jaringanmu. — Laptop harian

**Narasi VO**

Adaptor laptopmu adalah mesin pemotong tegangan ribuan kali per detik yang mengubah listrik jaringan rumah menjadi DC bersih untuk baterai laptop penggunanya.
Transformator ferit mungilnya adalah alasan ia ringan di tasmu dibandingkan batu bata adaptor linear pendahulunya yang berat.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Switch-mode power supply (ensiklopedia)
  https://en.wikipedia.org/wiki/Switch-mode_power_supply
- **Wikipedia EN** — AC adapter (ensiklopedia)
  https://en.wikipedia.org/wiki/AC_adapter
- **Britannica** — Power supply — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±141 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±22 dtk — BAB · AC DISEARAHTKAN DULU TINGGI — DC kasar bertegangan tinggi.
- ±24 dtk — BAB · DIPOTONG RIBUAN KALI SEDETIK — Ferit mungil menerima potongan.
- ±23 dtk — BAB · DISEARAHKAN LAGI RENDAH STABIL — Umpan balik menjaga terus.
- ±26 dtk — BAB · RINGAN DINGIN EFISIEN TINGGI — Linear lama panas berat.
- ±23 dtk — VONIS/JAWABAN — Dipotong ribuan kali menjadi ringan dan efisien.
- ±16 dtk — SESUDAHNYA — Batu bata hitam pemotong listrik jaringanmu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dipotong ribuan kali semenit. / Adaptor switching mengubah tegangan jaringanmu menjadi DC stabil laptop dengan pemotongan frekuensinya.

**BAB · AC DISEARAHTKAN DULU TINGGI — DC kasar bertegangan tinggi.**

Di gerbang adaptor switching laptop, tegangan arus bolak-balik jaringan listrik rumah pertama disearahkan jembatan diodanya menjadi DC kasar bertegangan tinggi. //
DC berdenyut bertegangan tinggi itulah bahan mentah yang akan dipotong-potong transistor sakelarnya menjadi energi yang dapat diturunkan. //
Penyearahan awal itulah tahap pertama seluruh rantai konversi switching adaptor laptop modern penggunanya yang mungil itu.

**BAB · DIPOTONG RIBUAN KALI SEDETIK — Ferit mungil menerima potongan.**

Transistor sakelar adaptor itu kemudian memotong-motong DC bertegangan tinggi tersebut ribuan hingga ratusan ribu kali setiap detiknya secara elektronik. //
Pemotongan frekuensi tinggi itulah yang memungkinkan transformator ferit mungilnya menurunkan tegangan secara efisien tanpa bobot baja raksasa adaptor linear lama. //
Transformator ferit mungil itulah alasan adaptor switching laptop jauh lebih ringan dan kecil daripada adaptor linear pendahulunya yang panas.

**BAB · DISEARAHKAN LAGI RENDAH STABIL — Umpan balik menjaga terus.**

Setelah diturunkan transformator feritnya, tegangan potongan itu disearahkan kembali menjadi DC rendah yang diatur presisi untuk laptop penggunanya. //
Sirkuit umpan balik adaptor terus memantau tegangan keluarnya itu menyesuaikan lebar denyutnya agar tetap stabil pada nilai nominal laptopnya. //
Pengaturan umpan balik itulah yang membuat adaptor switching menghasilkan DC bersih yang aman bagi baterai dan sistem laptop penggunanya.

**BAB · RINGAN DINGIN EFISIEN TINGGI — Linear lama panas berat.**

Efisiensi pemotongan frekuensi tinggi membuat adaptor switching hanya membuang sedikit energi sebagai panas dibandingkan adaptor linear jadul yang berat dan panas. //
Dingin dan ringannya adaptor switching laptop modern itulah hasil langsung dari arsitektur pemotongan ribuan kali per detiknya itu di batu bata hitam pengisinya. //
Adaptor switching yang ringan dan dingin itu menjadi sumber tenaga andal seluruh laptop modern penggunanya di mana pun ia bekerja.

**VONIS/JAWABAN — Dipotong ribuan kali menjadi ringan dan efisien.**

Adaptor switching pertama menyearahkan tegangan jaringan menjadi DC tinggi kemudian transistornya memotongnya ribuan hingga ratusan ribu kali per detik ke transformator ferit mungil yang menurunkannya menjadi DC rendah diatur stabil untuk laptop penggunanya. //
Efisiensi pemotongan frekuensi tinggi itulah yang membuat adaptor laptop modern ringan, dingin, dan kecil dibandingkan adaptor linear lama yang panas dan berat.

**SESUDAHNYA — Batu bata hitam pemotong listrik jaringanmu.**

Adaptor laptopmu adalah mesin pemotong tegangan ribuan kali per detik yang mengubah listrik jaringan rumah menjadi DC bersih untuk baterai laptop penggunanya. //
Transformator ferit mungilnya adalah alasan ia ringan di tasmu dibandingkan batu bata adaptor linear pendahulunya yang berat.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Transistor switching adaptor
- Transformator ferit adaptor
- Adaptor laptop harian pengguna
- Umpan balik tegangan keluar
- DC
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
