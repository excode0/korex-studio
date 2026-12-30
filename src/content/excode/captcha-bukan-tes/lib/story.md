# CAPTCHA — Tes Manusia yang Sekaligus Melatih AI

CAPTCHA (Completely Automated Public Turing test to tell Computers and Humans Apart) diperkenalkan peneliti Carnegie Mellon di awal 2000-an untuk membedakan manusia dari bot otomatis. Versi reCAPTCHA dari Google memakai verifikasi perilaku dan tantangan gambar yang jawabannya juga menjadi data berlabel bermanfaat, misalnya untuk pengenalan objek dan pemetaan jalan, sebelum sebagian besarnya beralih ke penilaian risiko tak terlihat.

Hook: Klik gambar bus di CAPTCHA terasa seperti ujian. Tapi jutaan klik seperti itu juga menjadi data berlabel untuk melatih AI pengenal gambar. Tes buktikan-kamu-manusia sejak awal 2000-an itu ternyata mengajar mesin sambil menyaring bot. Jadi apa yang sebenarnya kamu kerjakan saat mengeklik?

Status: Sejarah CAPTCHA dan reCAPTCHA terdokumentasi luas; kegunaan data gambarnya untuk pelatihan dilaporkan dalam berbagai wawancara pendirinya.

Peringatan konten: Konten edukasi keamanan web. CAPTCHA dijelaskan sebagai mekanisme publik anti-bot, bukan alat menembus perlindungan.

### 02. BAB · BUKTIKAN KAMU MANUSIA — Bot membaca huruf secara berbeda. — Tes Turing publik

**Narasi VO**

CAPTCHA awalnya adalah huruf-huruf terdistorsi yang mudah bagi manusia, sulit bagi program lama.
Tujuannya satu: menyingkirkan bot otomatis dari formulir dan akun.
Tes itu adalah tembok pagar digital generasi pertama.

**Arahan visual**



### 03. BAB · GAMBAR JADI DATA — Klikmu melatih mesin. — reCAPTCHA von Ahn

**Narasi VO**

Luis von Ahn membawa reCAPTCHA ke Google dan mengubah tantangan menjadi pelabelan gambar.
Jutaan klik ‘ada bus di sini’ menjadi data yang melatih pengenalan objek.
Manusia membuktikan dirinya sambil mengajar mesin secara gratis.

**Arahan visual**



### 04. BAB · KINI TAK TERLIHAT — Tanpa mengeklik gambar. — Skor risiko

**Narasi VO**

CAPTCHA modern menilai perilaku browser dan konteksnya tanpa tantangan visual.
Hanya interaksi yang mencurigakan yang masih diminta verifikasi eksplisit.
Tesnya belajar bersembunyi di balik skor probabilitas.

**Arahan visual**



### 05. BAB · LOMBA YANG TAK PERNAH SELESAI — Kucing dan tikus digital. — Bot belajar juga

**Narasi VO**

Bot modern dengan AI juga membaik membaca gambar dan meniru perilaku.
Setiap generasi CAPTCHA memicu generasi bot berikutnya.
Pagar digital ini adalah perlombaan yang tidak pernah benar-benar dimenangi siapa pun.

**Arahan visual**



### 06. VONIS/JAWABAN — Tes manusia yang mengajar mesin. — Keamanan Web

**Narasi VO**

Klik gambar CAPTCHA dulu menyaring bot, kemudian melabeli jutaan gambar untuk AI.
Hari ini ia lebih sering menilai diam-diam lewat skor risiko.

**Arahan visual**



### 07. SESUDAHNYA — Terus berevolusi ke tak terlihat. — Keamanan Web

**Narasi VO**

Verifikasi modern meminimalkan gangguan pengguna sambil menjaga gerbang.
Buktikan kamu manusia kini sebagian besar terjadi tanpa kamu sadari.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — CAPTCHA (ensiklopedia)
  https://en.wikipedia.org/wiki/CAPTCHA
- **Wikipedia EN** — ReCAPTCHA (ensiklopedia)
  https://en.wikipedia.org/wiki/ReCAPTCHA
- **Carnegie Mellon University** — Luis von Ahn — CMU (resmi)
  https://www.cmu.edu/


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
- ±12 dtk — BAB · BUKTIKAN KAMU MANUSIA — Bot membaca huruf secara berbeda.
- ±14 dtk — BAB · GAMBAR JADI DATA — Klikmu melatih mesin.
- ±11 dtk — BAB · KINI TAK TERLIHAT — Tanpa mengeklik gambar.
- ±12 dtk — BAB · LOMBA YANG TAK PERNAH SELESAI — Kucing dan tikus digital.
- ±9 dtk — VONIS/JAWABAN — Tes manusia yang mengajar mesin.
- ±7 dtk — SESUDAHNYA — Terus berevolusi ke tak terlihat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Klik gambar bus di CAPTCHA terasa seperti ujian. / Tapi jutaan klik seperti itu juga menjadi data berlabel untuk melatih AI pengenal gambar. / Tes buktikan-kamu-manusia sejak awal 2000-an itu ternyata mengajar mesin sambil menyaring bot. / Jadi apa yang sebenarnya kamu kerjakan saat mengeklik?

**BAB · BUKTIKAN KAMU MANUSIA — Bot membaca huruf secara berbeda.**

CAPTCHA awalnya adalah huruf-huruf terdistorsi yang mudah bagi manusia, sulit bagi program lama. //
Tujuannya satu: menyingkirkan bot otomatis dari formulir dan akun. //
Tes itu adalah tembok pagar digital generasi pertama.

**BAB · GAMBAR JADI DATA — Klikmu melatih mesin.**

Luis von Ahn membawa reCAPTCHA ke Google dan mengubah tantangan menjadi pelabelan gambar. //
Jutaan klik ‘ada bus di sini’ menjadi data yang melatih pengenalan objek. //
Manusia membuktikan dirinya sambil mengajar mesin secara gratis.

**BAB · KINI TAK TERLIHAT — Tanpa mengeklik gambar.**

CAPTCHA modern menilai perilaku browser dan konteksnya tanpa tantangan visual. //
Hanya interaksi yang mencurigakan yang masih diminta verifikasi eksplisit. //
Tesnya belajar bersembunyi di balik skor probabilitas.

**BAB · LOMBA YANG TAK PERNAH SELESAI — Kucing dan tikus digital.**

Bot modern dengan AI juga membaik membaca gambar dan meniru perilaku. //
Setiap generasi CAPTCHA memicu generasi bot berikutnya. //
Pagar digital ini adalah perlombaan yang tidak pernah benar-benar dimenangi siapa pun.

**VONIS/JAWABAN — Tes manusia yang mengajar mesin.**

Klik gambar CAPTCHA dulu menyaring bot, kemudian melabeli jutaan gambar untuk AI. //
Hari ini ia lebih sering menilai diam-diam lewat skor risiko.

**SESUDAHNYA — Terus berevolusi ke tak terlihat.**

Verifikasi modern meminimalkan gangguan pengguna sambil menjaga gerbang. //
Buktikan kamu manusia kini sebagian besar terjadi tanpa kamu sadari.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- von Ahn dkk.
- reCAPTCHA
- Formulir web
- Label gambar jalanan
- AI
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
