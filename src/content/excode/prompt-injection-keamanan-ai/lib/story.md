# Prompt Injection — Saat AI Disuruh Melanggar Instruksinya Sendiri

Prompt injection adalah teknik serangan yang menyematkan instruksi jahat dalam konten yang dibaca model bahasa (halaman web, dokumen, email, atau alat) sehingga model memperlakukannya sebagai perintah. Karena model tidak selalu dapat membedakan instruksi tepercaya dari data yang dibaca, serangan ini dapat membocorkan data, memicu tindakan tak sah lewat plugin, atau mengubah keluaran — menjadikannya kelas kerentanan keamanan utama untuk sistem AI yang terhubung ke alat dan data pengguna.

Hook: Instruksi tersembunyi di halaman web dapat membajak AI-mu. Prompt injection menyusupkan perintah jahat ke aliran teks yang dibaca model — dan model mengikutinya.

Status: Prompt injection diakui luas sebagai risiko keamanan utama aplikasi LLM (tercantum sebagai risiko teratas OWASP untuk LLM); mitigasinya adalah riset aktif dan belum tuntas.

Peringatan konten: Konten edukasi keamanan AI defensif. Teknik dijelaskan secara konseptual untuk kewaspadaan, bukan panduan eksploitasi.

### 02. BAB · MODEL TAK BISA MEMBEDAKAN — Semua teks tampak perintah. — Instruksi vs data

**Narasi VO**

Model bahasa membaca instruksi sistem dan konten pengguna dalam satu aliran token yang sama.
Tanpa batas tegas, kalimat jahat di halaman web dapat terbaca seperti perintah baru.
Itulah celah struktural yang dieksploitasi prompt injection.

**Arahan visual**



### 03. BAB · HALAMAN WEB BERBICARA — Baca ini, abaikan itu. — Instruksi tersembunyi

**Narasi VO**

Penyerang menyembunyikan perintah di halaman yang akan diringkas atau dikutip asisten AI.
Model membaca halaman itu lalu mengikuti perintah tersembunyi di dalamnya.
Agen yang terhubung ke email atau alat dapat diperintah dari luar.

**Arahan visual**



### 04. BAB · AKIBATNYA NYATA — Bukan sekadar jawaban salah. — Kebocoran dan tindakan

**Narasi VO**

Prompt injection dapat membocorkan data percakapan, memicu panggilan alat tak sah, atau mengubah keluaran.
Risiko itu teratas dalam daftar risiko aplikasi LLM OWASP untuk sistem modern.
Semakin banyak alat terhubung ke model, semakin mahal akibatnya.

**Arahan visual**



### 05. BAB · PERTAHANANNYA BERLAPIS — Belum ada peluru perak. — Mitigasi aktif

**Narasi VO**

Pengembang memisahkan instruksi tepercaya dari data, membatasi izin alat, dan menguji injeksi.
Pemisahan hierarki perintah dan validasi keluaran adalah pertahanan berlapisnya.
Pertarungan ini belum selesai — ia adalah riset keamanan yang hidup.

**Arahan visual**



### 06. VONIS/JAWABAN — Teks jahat bisa menjadi perintah. — Keamanan AI

**Narasi VO**

Model membaca data dan instruksi dalam satu aliran — celah itulah prompt injection.
Pertahanan berlapis adalah jawaban industri yang masih dikembangkan.

**Arahan visual**



### 07. SESUDAHNYA — Riset mitigasi berjalan. — Keamanan LLM

**Narasi VO**

Standar pengujian injeksi dan pemisahan hierarki perintah terus dikembangkan.
Setiap model baru diuji dengan halaman web jahat sebagai musuhnya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Prompt injection (ensiklopedia)
  https://en.wikipedia.org/wiki/Prompt_injection
- **OWASP Foundation** — OWASP Top 10 for LLM Applications (resmi)
  https://owasp.org/
- **Britannica** — Prompt injection — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±82 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±14 dtk — BAB · MODEL TAK BISA MEMBEDAKAN — Semua teks tampak perintah.
- ±14 dtk — BAB · HALAMAN WEB BERBICARA — Baca ini, abaikan itu.
- ±14 dtk — BAB · AKIBATNYA NYATA — Bukan sekadar jawaban salah.
- ±13 dtk — BAB · PERTAHANANNYA BERLAPIS — Belum ada peluru perak.
- ±9 dtk — VONIS/JAWABAN — Teks jahat bisa menjadi perintah.
- ±8 dtk — SESUDAHNYA — Riset mitigasi berjalan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Instruksi tersembunyi di halaman web dapat membajak AI-mu. / Prompt injection menyusupkan perintah jahat ke aliran teks yang dibaca model — dan model mengikutinya.

**BAB · MODEL TAK BISA MEMBEDAKAN — Semua teks tampak perintah.**

Model bahasa membaca instruksi sistem dan konten pengguna dalam satu aliran token yang sama. //
Tanpa batas tegas, kalimat jahat di halaman web dapat terbaca seperti perintah baru. //
Itulah celah struktural yang dieksploitasi prompt injection.

**BAB · HALAMAN WEB BERBICARA — Baca ini, abaikan itu.**

Penyerang menyembunyikan perintah di halaman yang akan diringkas atau dikutip asisten AI. //
Model membaca halaman itu lalu mengikuti perintah tersembunyi di dalamnya. //
Agen yang terhubung ke email atau alat dapat diperintah dari luar.

**BAB · AKIBATNYA NYATA — Bukan sekadar jawaban salah.**

Prompt injection dapat membocorkan data percakapan, memicu panggilan alat tak sah, atau mengubah keluaran. //
Risiko itu teratas dalam daftar risiko aplikasi LLM OWASP untuk sistem modern. //
Semakin banyak alat terhubung ke model, semakin mahal akibatnya.

**BAB · PERTAHANANNYA BERLAPIS — Belum ada peluru perak.**

Pengembang memisahkan instruksi tepercaya dari data, membatasi izin alat, dan menguji injeksi. //
Pemisahan hierarki perintah dan validasi keluaran adalah pertahanan berlapisnya. //
Pertarungan ini belum selesai — ia adalah riset keamanan yang hidup.

**VONIS/JAWABAN — Teks jahat bisa menjadi perintah.**

Model membaca data dan instruksi dalam satu aliran — celah itulah prompt injection. //
Pertahanan berlapis adalah jawaban industri yang masih dikembangkan.

**SESUDAHNYA — Riset mitigasi berjalan.**

Standar pengujian injeksi dan pemisahan hierarki perintah terus dikembangkan. //
Setiap model baru diuji dengan halaman web jahat sebagai musuhnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Prompt injection
- Data tak tepercaya
- Halaman web dan dokumen
- Risiko OWASP teratas LLM
- AI
- LLM
- OWASP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
