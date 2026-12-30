# Firewall — Penjaga Gerbang Jaringanmu

Firewall adalah sistem yang menegakkan kebijakan keamanan dengan menyaring lalu lintas jaringan berdasarkan aturan (alamat IP, port, protokol, dan pada firewall stateful juga status koneksi). Firewall generasi awal 1990-an memakai packet filtering; generasi berikutnya menambahkan inspeksi stateful dan aplikasi. Prinsip default-nya adalah default-deny: hanya yang diizinkan aturan yang lewat.

Hook: Setiap paket data yang mau masuk jaringamu diperiksa penjaga gerbang bernama firewall. Aturannya kejam tapi aman: mulai dari menolak semua, baru membuka yang perlu — misalnya port 443 untuk HTTPS. Kenapa yang ditolak justru yang menyelamatkanmu?

Status: Istilah firewall jaringan bermula akhir 1980-an–awal 1990-an; kemampuannya bervariasi besar antarjenis (host, network, NGFW).

Peringatan konten: Konten edukasi keamanan jaringan defensif. Firewall dijelaskan sebagai mekanisme penyaringan yang sah.

### 02. BAB · PERIKSA SETIAP PAKET — Tak ada yang lewat tak diperiksa. — Di gerbang jaringan

**Narasi VO**

Setiap paket yang mencoba masuk atau keluar diperiksa firewall.
Ia membaca alamat asal, tujuan, port, dan jenis protokolnya.
Paket yang cocok aturan boleh jalan; sisanya ditolak.

**Arahan visual**



### 03. BAB · DEFAULT-NYA MENOLAK — Yang tak diizinkan, ditolak. — Default-deny

**Narasi VO**

Firewall yang aman mulai dari menolak semuanya.
Administrator lalu membuka hanya pintu-pintu yang memang dibutuhkan.
Keamanan dimulai dari daftar larangan total, bukan daftar izin panjang.

**Arahan visual**



### 04. BAB · INGAT KONEKSI SEBELUMNYA — Balasan sah boleh pulang. — Stateful inspection

**Narasi VO**

Firewall stateful mengingat koneksi keluar yang kamu mulai.
Balasan dari koneksi itu diizinkan kembali tanpa aturan khusus.
Konsernya yang tanpa izin akan ditolak di pintu yang sama.

**Arahan visual**



### 05. BAB · LEBIH DARI PAKET — Memeriksa isi percakapan. — NGFW aplikasi

**Narasi VO**

Firewall generasi baru (NGFW) memeriksa aplikasi di dalam lalu lintasnya.
Ia menandai perilaku mencurigakan, bukan hanya alamat dan port.
Penjaga gerbang itu kini juga membaca isi surat yang lewat.

**Arahan visual**



### 06. VONIS/JAWABAN — Penjaga yang kejam demi aman. — Keamanan Jaringan

**Narasi VO**

Aturan allow/deny dan prinsip default-deny memutuskan setiap paket yang lewat.
Firewall adalah undang-undang tertulis bagi lalu lintas jaringanmu.

**Arahan visual**



### 07. SESUDAHNYA — Dipakai di host dan cloud. — Keamanan Modern

**Narasi VO**

Firewall kini hidup di laptop, jaringan perusahaan, dan cloud sekaligus.
Gerbangnya berlapis — tetapi prinsipnya tetap satu daftar aturan.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Firewall (computing) (ensiklopedia)
  https://en.wikipedia.org/wiki/Firewall_(computing)
- **Cisco** — What is a firewall — Cisco (resmi)
  https://www.cisco.com/
- **Britannica** — Firewall — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±74 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±15 dtk — PROLOG — Hook
- ±11 dtk — BAB · PERIKSA SETIAP PAKET — Tak ada yang lewat tak diperiksa.
- ±10 dtk — BAB · DEFAULT-NYA MENOLAK — Yang tak diizinkan, ditolak.
- ±11 dtk — BAB · INGAT KONEKSI SEBELUMNYA — Balasan sah boleh pulang.
- ±12 dtk — BAB · LEBIH DARI PAKET — Memeriksa isi percakapan.
- ±7 dtk — VONIS/JAWABAN — Penjaga yang kejam demi aman.
- ±8 dtk — SESUDAHNYA — Dipakai di host dan cloud.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Setiap paket data yang mau masuk jaringamu diperiksa penjaga gerbang bernama firewall. / Aturannya kejam tapi aman: mulai dari menolak semua, baru membuka yang perlu — misalnya port 443 untuk HTTPS. / Kenapa yang ditolak justru yang menyelamatkanmu?

**BAB · PERIKSA SETIAP PAKET — Tak ada yang lewat tak diperiksa.**

Setiap paket yang mencoba masuk atau keluar diperiksa firewall. //
Ia membaca alamat asal, tujuan, port, dan jenis protokolnya. //
Paket yang cocok aturan boleh jalan; sisanya ditolak.

**BAB · DEFAULT-NYA MENOLAK — Yang tak diizinkan, ditolak.**

Firewall yang aman mulai dari menolak semuanya. //
Administrator lalu membuka hanya pintu-pintu yang memang dibutuhkan. //
Keamanan dimulai dari daftar larangan total, bukan daftar izin panjang.

**BAB · INGAT KONEKSI SEBELUMNYA — Balasan sah boleh pulang.**

Firewall stateful mengingat koneksi keluar yang kamu mulai. //
Balasan dari koneksi itu diizinkan kembali tanpa aturan khusus. //
Konsernya yang tanpa izin akan ditolak di pintu yang sama.

**BAB · LEBIH DARI PAKET — Memeriksa isi percakapan.**

Firewall generasi baru (NGFW) memeriksa aplikasi di dalam lalu lintasnya. //
Ia menandai perilaku mencurigakan, bukan hanya alamat dan port. //
Penjaga gerbang itu kini juga membaca isi surat yang lewat.

**VONIS/JAWABAN — Penjaga yang kejam demi aman.**

Aturan allow/deny dan prinsip default-deny memutuskan setiap paket yang lewat. //
Firewall adalah undang-undang tertulis bagi lalu lintas jaringanmu.

**SESUDAHNYA — Dipakai di host dan cloud.**

Firewall kini hidup di laptop, jaringan perusahaan, dan cloud sekaligus. //
Gerbangnya berlapis — tetapi prinsipnya tetap satu daftar aturan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Firewall stateful
- Aturan default-deny
- Perbatasan jaringan
- Daftar aturan allow/deny
- HTTPS
- NGFW
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
