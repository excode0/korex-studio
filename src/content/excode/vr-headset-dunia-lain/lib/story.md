# VR Headset — Dua Layar untuk Satu Dunia Maya

Headset realitas virtual menampilkan gambar stereoskopik terpisah untuk tiap mata dari layar atau panel mikro pada jarak fokus dekat lewat lensa, sementara sensor IMU dan kamera/optik melacak posisi dan orientasi kepala (6 derajat kebebasan) belasan sampai ratusan kali per detik. Latency gerak-ke-foton yang rendah — umumnya ditargetkan di bawah 20 milidetik — sangat penting agar ilusi kehadiran tidak memicu mabuk gerak.

Hook: Dua layar di depan matamu menipu otak ke ruang lain. Otakmu menerima dua gambar berbeda yang sudutnya selaras dengan gerakan nyata — dan menyimpulkan kamu berada di tempat lain. Itulah tipuan persepsi yang membuatnya terasa nyata.

Status: Target latency < ±20 ms adalah pedoman industri umum untuk kenyamanan VR; teknologi pelacakan bervariasi antar-headset.

Peringatan konten: Konten edukasi realitas virtual. VR dijelaskan sebagai perangkat tampilan dan pelacak, bukan pengalaman supranatural.

### 02. BAB · DUA MATA, DUA GAMBAR — Otak menyatukan kedalaman palsu. — Stereoskopik dekat

**Narasi VO**

Setiap mata menerima gambarnya sendiri dari layar terpisah di headset.
Kedua gambar berbeda sudut pandang seperti mata asli melihat dunia.
Otak membaca bedanya sebagai kedalaman — di ruang yang tidak ada.

**Arahan visual**

 Foto nyata: TOKOH · SENSOR IMU (Collision Conf).

### 03. BAB · KEPALA DIPINDAI TERUS — Gerak menjadi sudut pandang. — Pelacakan 6 derajat

**Narasi VO**

Sensor headset membaca rotasi dan posisi kepalamu berkali-kali per detik.
Dunia virtual digeser persis mengikuti gerakan kepalamu.
Menoleh membuka ruangan yang semula tak terlihat — itu imersinya.

**Arahan visual**

 Foto nyata: ARSIP · RUANG BERMAIN DAN LABORATORIUM (Collision Conf).

### 04. BAB · LATENSI ITU KENYAMANAN — Telat berarti mabuk. — Gerak-ke-foton <20 ms

**Narasi VO**

Jika gambar terlambat mengikuti kepala, otak menerima sinyal yang bertabrakan.
Hasilnya mabuk gerak yang membuat VR awal terasa menyiksa.
Racing melawan waktu milidetik adalah perang utama insinyur VR.

**Arahan visual**

 Foto nyata: ARSIP · GAMBAR STEREO PER MATA (Collision Conf).

### 05. BAB · 2016 GELOMBANG KONSUMEN — Masuk ruang keluarga. — Headset modern pertama

**Narasi VO**

Headset konsumen modern pertama gelombang 2016 membawa VR ke publik luas.
Grafis waktu-nyata dan pelacakan luar membuat kehadirannya meyakinkan.
Dua layar di wajah itu menjadi gerbang industri imersi baru.

**Arahan visual**

 Foto nyata: TOKOH · HEADSET VR MODERN (Collision Conf).

### 06. VONIS/JAWABAN — Tipuan perseptual yang jujur secara teknis. — Realitas Virtual

**Narasi VO**

Dua gambar stereo dan pelacakan kepala milidetik meyakinkan otak kamu berada di tempat lain.
VR adalah ilusi yang dihitung dengan sangat tepat.

**Arahan visual**



### 07. SESUDAHNYA — Masuk pelatihan dan medis. — Aplikasi Imersif

**Narasi VO**

VR dipakai melatih pilot, dokter bedah, dan teknisi berbahaya tanpa risiko asli.
Dua layar itu kini mengajar pekerjaan yang tidak bisa dilakukan langsung.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Virtual reality headset (ensiklopedia)
  https://en.wikipedia.org/wiki/Virtual_reality_headset
- **Wikipedia EN** — Virtual reality (ensiklopedia)
  https://en.wikipedia.org/wiki/Virtual_reality
- **PubMed Central** — Motion sickness in VR — PMC (resmi)
  https://pmc.ncbi.nlm.nih.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±85 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±18 dtk — PROLOG — Hook
- ±13 dtk — BAB · DUA MATA, DUA GAMBAR — Otak menyatukan kedalaman palsu.
- ±11 dtk — BAB · KEPALA DIPINDAI TERUS — Gerak menjadi sudut pandang.
- ±12 dtk — BAB · LATENSI ITU KENYAMANAN — Telat berarti mabuk.
- ±12 dtk — BAB · 2016 GELOMBANG KONSUMEN — Masuk ruang keluarga.
- ±9 dtk — VONIS/JAWABAN — Tipuan perseptual yang jujur secara teknis.
- ±10 dtk — SESUDAHNYA — Masuk pelatihan dan medis.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dua layar di depan matamu menipu otak ke ruang lain. / Otakmu menerima dua gambar berbeda yang sudutnya selaras dengan gerakan nyata — dan menyimpulkan kamu berada di tempat lain. / Itulah tipuan persepsi yang membuatnya terasa nyata.

**BAB · DUA MATA, DUA GAMBAR — Otak menyatukan kedalaman palsu.**

Setiap mata menerima gambarnya sendiri dari layar terpisah di headset. //
Kedua gambar berbeda sudut pandang seperti mata asli melihat dunia. //
Otak membaca bedanya sebagai kedalaman — di ruang yang tidak ada.

**BAB · KEPALA DIPINDAI TERUS — Gerak menjadi sudut pandang.**

Sensor headset membaca rotasi dan posisi kepalamu berkali-kali per detik. //
Dunia virtual digeser persis mengikuti gerakan kepalamu. //
Menoleh membuka ruangan yang semula tak terlihat — itu imersinya.

**BAB · LATENSI ITU KENYAMANAN — Telat berarti mabuk.**

Jika gambar terlambat mengikuti kepala, otak menerima sinyal yang bertabrakan. //
Hasilnya mabuk gerak yang membuat VR awal terasa menyiksa. //
Racing melawan waktu milidetik adalah perang utama insinyur VR.

**BAB · 2016 GELOMBANG KONSUMEN — Masuk ruang keluarga.**

Headset konsumen modern pertama gelombang 2016 membawa VR ke publik luas. //
Grafis waktu-nyata dan pelacakan luar membuat kehadirannya meyakinkan. //
Dua layar di wajah itu menjadi gerbang industri imersi baru.

**VONIS/JAWABAN — Tipuan perseptual yang jujur secara teknis.**

Dua gambar stereo dan pelacakan kepala milidetik meyakinkan otak kamu berada di tempat lain. //
VR adalah ilusi yang dihitung dengan sangat tepat.

**SESUDAHNYA — Masuk pelatihan dan medis.**

VR dipakai melatih pilot, dokter bedah, dan teknisi berbahaya tanpa risiko asli. //
Dua layar itu kini mengajar pekerjaan yang tidak bisa dilakukan langsung.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Headset VR modern
- Sensor IMU
- Ruang bermain dan laboratorium
- Gambar stereo per mata
- VR
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
