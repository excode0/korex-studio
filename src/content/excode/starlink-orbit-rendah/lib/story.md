# Starlink — Internet dari Orbit Rendah

Starlink adalah konstelasi satelit broadband orbit bumi rendah (LEO) dari SpaceX, dengan satelit umumnya mengorbit sekitar 550 km dan memakai antena phased-array di terminal pengguna untuk melacak satelit yang lewat. Ketinggian rendahnya memotong latensi dibanding satelit geostasioner (sekitar 36.000 km) ke puluhan milidetik orde, dan konstelasi ribuan satelitnya menyediakan cakupan ke wilayah terpencil atau bergerak yang tidak terjangkau jaringan terestrial.

Hook: Satelit internet lama mengorbit 36.000 kilometer — sinyalnya pulang-pergi terasa jedanya. Starlink menaruh satelitnya hanya 550 kilometer, di bawah pesawat komersial. Latensinya jatuh ke puluhan milidetik. Berapa jauh orbit bisa diturunkan sebelum langit terasa dekat?

Status: Ketinggian operasi sekitar 550 km dan latensi puluhan milidetik adalah angka orde layanan yangmapan; kapasitas per sel bergantung jumlah satelit dan terminal aktif.

Peringatan konten: Konten edukasi satelit LEO. Starlink dijelaskan sebagai konstelasi komunikasi, bukan panduan pemakaiannya di yurisdiksi terlarang.

### 02. BAB · 550 KILOMETER, BUKAN 36.000 — Dekat adalah cepat. — Orbit rendah menang latensi

**Narasi VO**

Satelit geostasioner klasik mengorbit sekitar 36.000 kilometer di atas khatulistiwa.
Satelit Starlink mengorbit hanya sekitar 550 kilometer — di bawah stasiun luar angkasa.
Jarak pulang-perginya 65 kali lebih pendek, latensinya jatuh seketika.

**Arahan visual**



### 03. BAB · RIBUAN BINTANG BUATAN — Saling bergantian melayani. — Konstelasi LEO

**Narasi VO**

Setiap satelit melintas cepat dan digantikan satelit berikutnya dalam beberapa menit.
Terminal di tanah melacak estafet itu secara elektronik tanpa piring bergerak.
Ribuan satelit bersama-sama menutupi Bumi sebagai satu jaringan.

**Arahan visual**



### 04. BAB · ANTENA YANG MEMANDANG ELEKTRONIK — Berkas digerakkan elektronik. — Phased-array

**Narasi VO**

Terminal pengguna memakai susunan antena phased-array kecilnya.
Berkas sinyal dibelokkan secara elektronik mengikuti satelit yang lewat.
Tidak ada motor, dan pengguna cukup menaruhnya menghadap langit.

**Arahan visual**



### 05. BAB · UNTUK YANG TAK TERJANGKAU KABEL — Kapal, desa, lokasi bencana. — Tempat terpencil bergerak

**Narasi VO**

Di daerah tanpa serat dan menara seluler, orbit rendah menjadi menara di langit.
Kapal, pesawat, dan tim bencana menggunakan jalur yang sama.
Konstelasinya mengubah geografi menjadi sekadar koordinat layanan.

**Arahan visual**



### 06. VONIS/JAWABAN — Internet yang diturunkan orbitnya. — Satelit LEO

**Narasi VO**

550 km dan ribuan satelit memangkas latensi dibanding GEO 36.000 km.
Starlink menaruh menara seluler di langit untuk tempat kabel tak sampai.

**Arahan visual**



### 07. SESUDAHNYA — Konstelasi pesaing bermunculan. — Komunikasi Satelit

**Narasi VO**

Operator orbit rendah lain dan satelit langsung-ke-ponsel kini bangkit mengikuti.
Langit rendah itu menjadi infrastruktur komunikasi baru.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Starlink (ensiklopedia)
  https://en.wikipedia.org/wiki/Starlink
- **SpaceX** — Starlink — SpaceX (resmi)
  https://www.starlink.com/
- **Britannica** — Low Earth orbit — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±77 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±14 dtk — PROLOG — Hook
- ±13 dtk — BAB · 550 KILOMETER, BUKAN 36.000 — Dekat adalah cepat.
- ±12 dtk — BAB · RIBUAN BINTANG BUATAN — Saling bergantian melayani.
- ±10 dtk — BAB · ANTENA YANG MEMANDANG ELEKTRONIK — Berkas digerakkan elektronik.
- ±12 dtk — BAB · UNTUK YANG TAK TERJANGKAU KABEL — Kapal, desa, lokasi bencana.
- ±9 dtk — VONIS/JAWABAN — Internet yang diturunkan orbitnya.
- ±7 dtk — SESUDAHNYA — Konstelasi pesaing bermunculan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Satelit internet lama mengorbit 36.000 kilometer — sinyalnya pulang-pergi terasa jedanya. / Starlink menaruh satelitnya hanya 550 kilometer, di bawah pesawat komersial. / Latensinya jatuh ke puluhan milidetik. / Berapa jauh orbit bisa diturunkan sebelum langit terasa dekat?

**BAB · 550 KILOMETER, BUKAN 36.000 — Dekat adalah cepat.**

Satelit geostasioner klasik mengorbit sekitar 36.000 kilometer di atas khatulistiwa. //
Satelit Starlink mengorbit hanya sekitar 550 kilometer — di bawah stasiun luar angkasa. //
Jarak pulang-perginya 65 kali lebih pendek, latensinya jatuh seketika.

**BAB · RIBUAN BINTANG BUATAN — Saling bergantian melayani.**

Setiap satelit melintas cepat dan digantikan satelit berikutnya dalam beberapa menit. //
Terminal di tanah melacak estafet itu secara elektronik tanpa piring bergerak. //
Ribuan satelit bersama-sama menutupi Bumi sebagai satu jaringan.

**BAB · ANTENA YANG MEMANDANG ELEKTRONIK — Berkas digerakkan elektronik.**

Terminal pengguna memakai susunan antena phased-array kecilnya. //
Berkas sinyal dibelokkan secara elektronik mengikuti satelit yang lewat. //
Tidak ada motor, dan pengguna cukup menaruhnya menghadap langit.

**BAB · UNTUK YANG TAK TERJANGKAU KABEL — Kapal, desa, lokasi bencana.**

Di daerah tanpa serat dan menara seluler, orbit rendah menjadi menara di langit. //
Kapal, pesawat, dan tim bencana menggunakan jalur yang sama. //
Konstelasinya mengubah geografi menjadi sekadar koordinat layanan.

**VONIS/JAWABAN — Internet yang diturunkan orbitnya.**

550 km dan ribuan satelit memangkas latensi dibanding GEO 36.000 km. //
Starlink menaruh menara seluler di langit untuk tempat kabel tak sampai.

**SESUDAHNYA — Konstelasi pesaing bermunculan.**

Operator orbit rendah lain dan satelit langsung-ke-ponsel kini bangkit mengikuti. //
Langit rendah itu menjadi infrastruktur komunikasi baru.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Konstelasi Starlink
- Terminal phased-array
- Wilayah terpencil dan bergerak
- Latensi LEO vs GEO
- GEO
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
