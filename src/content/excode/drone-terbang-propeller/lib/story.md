# Drone — Terbang dengan Miring dan Imbang

Drone multirotor (umumnya quadcopter) terbang dengan memvariasikan kecepatan empat motor brushless: selisih kecepatan antar-motor menghasilkan gaya angkat, torsi yaw, dan kemiringan (pitch/roll) untuk bergerak horizontal. Pengendali penerbangan membaca giroskop, akselerometer, dan GPS ratusan sampai ribuan kali per detik dan menjalankan loop PID untuk menjaga sikap stabil di udara.

Hook: Drone tidak punya sayap dan tidak mengepak — ia miring untuk terbang. Keempat propellernya diperdagangkan kecepatannya: 2 depan diputar lebih cepat, 2 belakang dilambatkan, sementara komputer imbangnya membetulkan guncangan ribuan kali per detik. Bagaimana miring bisa menjadi kemudi?

Status: Prinsip diferensial thrust dan kontrol PID adalah fondasi multirotor modern yangmapan; regulasi penerbangan drone bervariasi menurut yurisdiksi.

Peringatan konten: Konten edukasi aerodinamika drone. Pengoperasian drone dijelaskan secara teknis umum, bukan panduan melanggar aturan udara.

### 02. BAB · MIRING ADALAH KEMUDI — Miring untuk maju. — Pitch dan roll

**Narasi VO**

Untuk bergerak maju, drone memiringkan badan ke depan.
Komponen gaya angkat yang miring itu kini punya arah horizontal.
Kemiringan kecil menentukan kecepatan dan arahnya.

**Arahan visual**

 Foto nyata: TOKOH · PENGENDALI PENERBANGAN PID (SilverStar at English Wikipedia).

### 03. BAB · EMPAT MOTOR BERDAGANG KECEPATAN — Cepat di satu sisi, lambat di lawannya. — Diferensial thrust

**Narasi VO**

Memutar lebih cepat motor depan dan melambatkan belakang membuat drone maju.
Membedakan putaran diagonal mengendalikan yaw tanpa ekor vertikal.
Seluruh manuvernya adalah pasar kecepatan empat motor.

**Arahan visual**

 Foto nyata: ARSIP · UDARA DEKAT TANAH (Lt. Col. Leslie Pratt).

### 04. BAB · IMU MENARI, PID MENJAWAB — Guncangan dibetulkan instan. — Ribuan koreksi per detik

**Narasi VO**

Giroskop dan akselerometer membaca kemiringan dan guncangan terus-menerus.
Algoritma PID memerintahkan koreksi motor sebelum manusia sempat bereaksi.
Drone yang terlihat diam sebenarnya sedang bertarung ribuan kali per detik.

**Arahan visual**

 Foto nyata: ARSIP · LOOP PID SIKAP (SilverStar at English Wikipedia).

### 05. BAB · TANPA SAYAP, TANPA EKOR — Komputer adalah stabilisatornya. — Stabilitas aktif

**Narasi VO**

Berbeda pesawat bersayap, multirotor secara alami tidak stabil di udara.
Stabilitasnya murni aktif: tanpa komputer, ia langsung jungkir.
Drone adalah software yang kebetulan punya propeller.

**Arahan visual**

 Foto nyata: TOKOH · QUADCOPTER (Josh Sorenson).

### 06. VONIS/JAWABAN — Terbang dengan miring yang dihitung. — Robotika Udara

**Narasi VO**

Empat motor memperdagangkan kecepatan untuk miring, maju, dan berputar.
Komputer imbanglah yang membuat miring menjadi terbang.

**Arahan visual**



### 07. SESUDAHNYA — Pengiriman dan survei nyata. — Drone Komersial

**Narasi VO**

Drone kini mengantar paket kecil, memetakan lahan, dan memeriksa infrastruktur.
Miring terhitung itu menjadi kendaraan kerja harian.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Quadcopter (ensiklopedia)
  https://en.wikipedia.org/wiki/Quadcopter
- **Wikipedia EN** — Unmanned aerial vehicle (ensiklopedia)
  https://en.wikipedia.org/wiki/Unmanned_aerial_vehicle
- **Wikipedia EN** — PID controller (ensiklopedia)
  https://en.wikipedia.org/wiki/PID_controller


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±73 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±10 dtk — BAB · MIRING ADALAH KEMUDI — Miring untuk maju.
- ±11 dtk — BAB · EMPAT MOTOR BERDAGANG KECEPATAN — Cepat di satu sisi, lambat di lawannya.
- ±12 dtk — BAB · IMU MENARI, PID MENJAWAB — Guncangan dibetulkan instan.
- ±10 dtk — BAB · TANPA SAYAP, TANPA EKOR — Komputer adalah stabilisatornya.
- ±7 dtk — VONIS/JAWABAN — Terbang dengan miring yang dihitung.
- ±7 dtk — SESUDAHNYA — Pengiriman dan survei nyata.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Drone tidak punya sayap dan tidak mengepak — ia miring untuk terbang. / Keempat propellernya diperdagangkan kecepatannya: 2 depan diputar lebih cepat, 2 belakang dilambatkan, sementara komputer imbangnya membetulkan guncangan ribuan kali per detik. / Bagaimana miring bisa menjadi kemudi?

**BAB · MIRING ADALAH KEMUDI — Miring untuk maju.**

Untuk bergerak maju, drone memiringkan badan ke depan. //
Komponen gaya angkat yang miring itu kini punya arah horizontal. //
Kemiringan kecil menentukan kecepatan dan arahnya.

**BAB · EMPAT MOTOR BERDAGANG KECEPATAN — Cepat di satu sisi, lambat di lawannya.**

Memutar lebih cepat motor depan dan melambatkan belakang membuat drone maju. //
Membedakan putaran diagonal mengendalikan yaw tanpa ekor vertikal. //
Seluruh manuvernya adalah pasar kecepatan empat motor.

**BAB · IMU MENARI, PID MENJAWAB — Guncangan dibetulkan instan.**

Giroskop dan akselerometer membaca kemiringan dan guncangan terus-menerus. //
Algoritma PID memerintahkan koreksi motor sebelum manusia sempat bereaksi. //
Drone yang terlihat diam sebenarnya sedang bertarung ribuan kali per detik.

**BAB · TANPA SAYAP, TANPA EKOR — Komputer adalah stabilisatornya.**

Berbeda pesawat bersayap, multirotor secara alami tidak stabil di udara. //
Stabilitasnya murni aktif: tanpa komputer, ia langsung jungkir. //
Drone adalah software yang kebetulan punya propeller.

**VONIS/JAWABAN — Terbang dengan miring yang dihitung.**

Empat motor memperdagangkan kecepatan untuk miring, maju, dan berputar. //
Komputer imbanglah yang membuat miring menjadi terbang.

**SESUDAHNYA — Pengiriman dan survei nyata.**

Drone kini mengantar paket kecil, memetakan lahan, dan memeriksa infrastruktur. //
Miring terhitung itu menjadi kendaraan kerja harian.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Quadcopter
- Pengendali penerbangan PID
- Udara dekat tanah
- Loop PID sikap
- PID
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
