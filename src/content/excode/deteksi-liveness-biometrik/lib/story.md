# Deteksi Liveness Biometrik — Wajahmu Harus Hidup untuk Lolos

Deteksi liveness (presentation attack detection) membedakan manusia hidup dari artefak presentasi seperti foto cetak, video rekaman, dan topeng. Caranya beragam: meminta gerakan mengikuti tantangan, menganalisis kedalaman wajah tiga dimensi, tekstur kulit, dan refleksi cahaya inframerah, hingga mengukur aliran darah wajah. Sistem pembayaran dan ponsel modern memakainya bersama pengenalan wajah agar bukti biometrik benar-benar berasal dari orang hidup di depan sensor saat itu juga.

Hook: Wajahmu harus hidup untuk lolos. Deteksi liveness menguji tanda kehidupan agar foto dan video rekaman gagal menipunya.

Status: Penjelasan teknologi anti-spoofing umum; standar pengujian memakai ISO/IEC 30107.

Peringatan konten: Pembahasan keamanan biometrik defensif untuk edukasi sistem; bukan panduan melewati sistem keamanan mana pun.

### 02. BAB · FOTO BISA MENIPU KAMERA — Gambar diam berbohong. — Serangan presentasi

**Narasi VO**

Pengenalan wajah awal hanya mencocokkan pola gambar dan bisa ditipu foto cetak pemiliknya.
Video rekaman menambahkan gerakan sehingga tiruan dan foto hidup tampak mirip bagi sistem sederhana.
Deteksi liveness lahir sebagai penjaga gerbang sebelum pencocokan wajah dilakukan.

**Arahan visual**



### 03. BAB · TANTANGAN GERAKAN — Ikuti instruksi acak. — Uji interaktif

**Narasi VO**

Sistem meminta pengguna menoleh, tersenyum, atau berkedip sesuai urutan acak saat itu.
Urutan yang selalu berubah membuat rekaman lama gagal mengikuti tantangan baru.
Interaksi hidup inilah bukti termudah bahwa ada manusia di depan kamera.

**Arahan visual**



### 04. BAB · FISIKA KULIT ASLI — Tekstur dan kedalaman. — Analisis sensor

**Narasi VO**

Sistem lanjutan menganalisis tekstur kulit, pantulan inframerah, dan kedalaman tiga dimensi wajah.
Foto datar gagal pada kedalaman, layar gagal pada pantulan, topeng gagal pada tekstur.
Beberapa sistem bahkan melacak aliran darah wajah melalui perubahan warna sangat halus.

**Arahan visual**



### 05. BAB · LOMBA SENJATA TERUS — Standar terus diuji. — Keamanan berlapis

**Narasi VO**

Pembuat serangan terus menaikkan kualitas topeng dan video sintetisnya.
Pengujian standar seperti ISO/IEC 30107 mengukur seberapa tahan sistem terhadap serangan itu.
Liveness modern adalah beberapa lapis uji gerak, fisik, dan fisiologi sekaligus.

**Arahan visual**



### 06. VONIS/JAWABAN — Hidup adalah bukti yang tak bisa difoto. — Keamanan biometrik

**Narasi VO**

Liveness memeriksa gerak, kedalaman, dan fisiologi sekaligus.
Foto diam berhenti bekerja sebagai kunci.

**Arahan visual**



### 07. SESUDAHNYA — Wajah menjadi sandi yang bergerak. — Ponsel modern

**Narasi VO**

Identitas kini termasuk membuktikan diri sedang hidup saat itu.
Lomba dengan tiruan sintetis tidak pernah benar-benar selesai.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Biometric presentation attack detection (ensiklopedia)
  https://en.wikipedia.org/wiki/Biometric_presentation_attack_detection
- **Wikipedia EN** — Facial recognition system (ensiklopedia)
  https://en.wikipedia.org/wiki/Facial_recognition_system
- **NIST** — ISO/IEC 30107 — NIST biometrics (resmi)
  https://www.nist.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±76 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · FOTO BISA MENIPU KAMERA — Gambar diam berbohong.
- ±14 dtk — BAB · TANTANGAN GERAKAN — Ikuti instruksi acak.
- ±15 dtk — BAB · FISIKA KULIT ASLI — Tekstur dan kedalaman.
- ±13 dtk — BAB · LOMBA SENJATA TERUS — Standar terus diuji.
- ±5 dtk — VONIS/JAWABAN — Hidup adalah bukti yang tak bisa difoto.
- ±7 dtk — SESUDAHNYA — Wajah menjadi sandi yang bergerak.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Wajahmu harus hidup untuk lolos. / Deteksi liveness menguji tanda kehidupan agar foto dan video rekaman gagal menipunya.

**BAB · FOTO BISA MENIPU KAMERA — Gambar diam berbohong.**

Pengenalan wajah awal hanya mencocokkan pola gambar dan bisa ditipu foto cetak pemiliknya. //
Video rekaman menambahkan gerakan sehingga tiruan dan foto hidup tampak mirip bagi sistem sederhana. //
Deteksi liveness lahir sebagai penjaga gerbang sebelum pencocokan wajah dilakukan.

**BAB · TANTANGAN GERAKAN — Ikuti instruksi acak.**

Sistem meminta pengguna menoleh, tersenyum, atau berkedip sesuai urutan acak saat itu. //
Urutan yang selalu berubah membuat rekaman lama gagal mengikuti tantangan baru. //
Interaksi hidup inilah bukti termudah bahwa ada manusia di depan kamera.

**BAB · FISIKA KULIT ASLI — Tekstur dan kedalaman.**

Sistem lanjutan menganalisis tekstur kulit, pantulan inframerah, dan kedalaman tiga dimensi wajah. //
Foto datar gagal pada kedalaman, layar gagal pada pantulan, topeng gagal pada tekstur. //
Beberapa sistem bahkan melacak aliran darah wajah melalui perubahan warna sangat halus.

**BAB · LOMBA SENJATA TERUS — Standar terus diuji.**

Pembuat serangan terus menaikkan kualitas topeng dan video sintetisnya. //
Pengujian standar seperti ISO/IEC 30107 mengukur seberapa tahan sistem terhadap serangan itu. //
Liveness modern adalah beberapa lapis uji gerak, fisik, dan fisiologi sekaligus.

**VONIS/JAWABAN — Hidup adalah bukti yang tak bisa difoto.**

Liveness memeriksa gerak, kedalaman, dan fisiologi sekaligus. //
Foto diam berhenti bekerja sebagai kunci.

**SESUDAHNYA — Wajah menjadi sandi yang bergerak.**

Identitas kini termasuk membuktikan diri sedang hidup saat itu. //
Lomba dengan tiruan sintetis tidak pernah benar-benar selesai.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Sistem liveness
- Foto dan video palsu
- Kamera ponsel
- ISO/IEC 30107
- IEC
- ISO
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
