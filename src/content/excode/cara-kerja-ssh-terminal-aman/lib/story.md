# Cara Kerja SSH — Terowongan Terenkripsi ke Server Jauhmu

Secure Shell (SSH, spesifikasi SSH-2 RFC 4251 tahun 2006) membangun kanal terenkripsi antara klien dan server untuk login jarak jauh dan eksekusi perintah yang aman. Pada awal sesi, klien memverifikasi identitas server lewat kunci host publiknya, lalu pertukaran kunci publik menyepakati kunci sesi simetris untuk mengenkripsi seluruh percakapan — termasuk kata sandi dan keluaran terminal — menggantikan protokol teks terbuka seperti Telnet.

Hook: Terminal jarak jauh tanpa pengintai. SSH mengenkripsi seluruh sesi loginmu ke server — kata sandi dan perintahmu bepergian dalam terowongan terkunci.

Status: SSH-2 adalah standar RFC 4251; praktik kunci host dan autentikasi kunci publik adalah penggunaan standar administrasinya.

Peringatan konten: Konten edukasi administrasi sistem defensif. SSH dijelaskan sebagai kanal administratif aman, bukan alat akses tanpa izin.

### 02. BAB · TELNET MEMBIARKAN SEMUA TERBACA — Kata sandi berjalan telanjang. — Era teks terbuka

**Narasi VO**

Sebelum SSH, protokol seperti Telnet mengirim kata sandi dan perintah sebagai teks terbuka.
Siapa pun di jalur jaringan yang sama dapat membaca sesi administrasimu.
Kelemahan warisan itulah yang hendak dibunuh SSH sejak pertengahan 1990-an.

**Arahan visual**



### 03. BAB · KENALAN DENGAN FINGERPRINT — Sidik kunci server. — Verifikasi host

**Narasi VO**

Pada awal sesi server menunjukkan kunci host publiknya kepada klien.
Klien memeriksa sidik kunci itu terhadap catatan yang dipercayai sebelumnya.
Bila cocok, sesi dilanjutkan dalam keyakinan berbicara dengan server yang benar.

**Arahan visual**



### 04. BAB · KUNCI DINEGOSIASIKAN — Rahasia tanpa pernah berbagi rahasia. — Pertukaran kunci

**Narasi VO**

Klien dan server menyepakati kunci sesi simetris lewat pertukaran kunci publik.
Seluruh isi sesi — perintah dan keluarannya — terenkripsi sejak titik itu.
Pengintip di tengah hanya melihat byte acak yang tak bermakna.

**Arahan visual**



### 05. BAB · STANDAR 2006 — Resmi dan awet. — RFC 4251 SSH-2

**Narasi VO**

Spesifikasi SSH-2 diterbitkan sebagai RFC 4251 pada Januari 2006.
Format paket dan pertukaran kuncinya menjadi standar yang diimplementasikan luas.
Hampir semua administrasi server modern berjalan di rel yang sama.

**Arahan visual**



### 06. VONIS/JAWABAN — Terowongan untuk terminal jauh. — Administrasi Sistem

**Narasi VO**

Verifikasi kunci host dan negosiasi kunci sesi mengenkripsi seluruh sesi SSH.
RFC 4251 tahun 2006 membuat Telnet menjadi fosil administrasi.

**Arahan visual**



### 07. SESUDAHNYA — Kunci publik menggantikan sandi. — DevOps Modern

**Narasi VO**

Autentikasi kunci publik SSH kini menjadi praktik standar menggantikan kata sandi.
Setiap sesi baru mewarisi verifikasi yang sama.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Secure Shell (ensiklopedia)
  https://en.wikipedia.org/wiki/Secure_Shell
- **IETF** — RFC 4251 — SSH Protocol Architecture (resmi)
  https://www.rfc-editor.org/rfc/rfc4251.txt
- **MDN Web Docs** — SSH — MDN glossary (resmi)
  https://developer.mozilla.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±77 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±14 dtk — BAB · TELNET MEMBIARKAN SEMUA TERBACA — Kata sandi berjalan telanjang.
- ±13 dtk — BAB · KENALAN DENGAN FINGERPRINT — Sidik kunci server.
- ±14 dtk — BAB · KUNCI DINEGOSIASIKAN — Rahasia tanpa pernah berbagi rahasia.
- ±12 dtk — BAB · STANDAR 2006 — Resmi dan awet.
- ±8 dtk — VONIS/JAWABAN — Terowongan untuk terminal jauh.
- ±7 dtk — SESUDAHNYA — Kunci publik menggantikan sandi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Terminal jarak jauh tanpa pengintai. / SSH mengenkripsi seluruh sesi loginmu ke server — kata sandi dan perintahmu bepergian dalam terowongan terkunci.

**BAB · TELNET MEMBIARKAN SEMUA TERBACA — Kata sandi berjalan telanjang.**

Sebelum SSH, protokol seperti Telnet mengirim kata sandi dan perintah sebagai teks terbuka. //
Siapa pun di jalur jaringan yang sama dapat membaca sesi administrasimu. //
Kelemahan warisan itulah yang hendak dibunuh SSH sejak pertengahan 1990-an.

**BAB · KENALAN DENGAN FINGERPRINT — Sidik kunci server.**

Pada awal sesi server menunjukkan kunci host publiknya kepada klien. //
Klien memeriksa sidik kunci itu terhadap catatan yang dipercayai sebelumnya. //
Bila cocok, sesi dilanjutkan dalam keyakinan berbicara dengan server yang benar.

**BAB · KUNCI DINEGOSIASIKAN — Rahasia tanpa pernah berbagi rahasia.**

Klien dan server menyepakati kunci sesi simetris lewat pertukaran kunci publik. //
Seluruh isi sesi — perintah dan keluarannya — terenkripsi sejak titik itu. //
Pengintip di tengah hanya melihat byte acak yang tak bermakna.

**BAB · STANDAR 2006 — Resmi dan awet.**

Spesifikasi SSH-2 diterbitkan sebagai RFC 4251 pada Januari 2006. //
Format paket dan pertukaran kuncinya menjadi standar yang diimplementasikan luas. //
Hampir semua administrasi server modern berjalan di rel yang sama.

**VONIS/JAWABAN — Terowongan untuk terminal jauh.**

Verifikasi kunci host dan negosiasi kunci sesi mengenkripsi seluruh sesi SSH. //
RFC 4251 tahun 2006 membuat Telnet menjadi fosil administrasi.

**SESUDAHNYA — Kunci publik menggantikan sandi.**

Autentikasi kunci publik SSH kini menjadi praktik standar menggantikan kata sandi. //
Setiap sesi baru mewarisi verifikasi yang sama.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kunci host server
- Kunci sesi SSH
- Terminal jarak jauh
- Verifikasi host key
- RFC
- SSH
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
