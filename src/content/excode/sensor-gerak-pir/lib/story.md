# Sensor Gerak PIR — Mata Inframerah yang Membaca Hangat

Sensor gerak lampu koridor adalah perangkat piroelektrik pasif (PIR) yang tidak memancarkan apa pun sama sekali. Di balik lensa Fresnel plastiknya yang berlekuk, elemen sensor membagi bidang pandangnya menjadi banyak zona inframerah; ketika tubuh hangat manusia bergerak melintasi zona-zona itu, radiasi panas inframerah yang diterima sensor berubah tiba-tiba. Perubahan radiasi itulah yang memicu sirkuitnya menyalakan lampu secara otomatis, dan ketiadaannya selama beberapa menit mematikan lampu kembali tanpa siapa pun menekan sakelar.

Hook: Mata_sensor membaca kehangatanmu. Sensor gerak PIR menyalakan lampu saat panas tubuhmu bergerak di bidang pandangnya.

Status: Penjelasan PIR pasif umum; jangkauan dan sensitivitas bervariasi model sensor dan lensa Fresnelnya.

Peringatan konten: Keselamatan pemasangan umum; sensor PIR luar ruangan sebaiknya diarahkan menghindari sumber panas langsung yang salah memicu.

### 02. BAB · TAK MEMANCAR APA PUN — Hanya menerima hangat. — Pasif sejati

**Narasi VO**

Sensor gerak PIR adalah perangkat pasif yang tidak memancarkan gelombang apa pun ke ruangan sama sekali.
Ia hanya menerima radiasi panas inframerah yang dipancarkan tubuh manusia dan benda hangat lainnya.
Sifat pasif itulah yang membuat sensor gerak koridor mengonsumsi daya nyaris nol saat berjaga.

**Arahan visual**



### 03. BAB · LENSA MEMBAGI ZONA — Bidang pandang terpotong. — Fresnel plastik

**Narasi VO**

Lensa Fresnel berlekuk di depan sensor membagi ruang di depannya menjadi banyak zona pandang inframerah.
Setiap zona memfokuskan radiasinya sendiri ke elemen piroelektrik mungil di belakang lensa tersebut.
Pembagian zona itulah yang membuat gerakan kecil dalam ruangan langsung mengubah sinyal sensornya.

**Arahan visual**



### 04. BAB · BERGERAK MEMICU SINYAL — Lampu menyala otomatis. — Perubahan radiasi panas

**Narasi VO**

Saat manusia hangat bergerak melintasi zona-zona pandang sensor, radiasi panas yang diterimanya berubah tiba-tiba.
Perubahan mendadak itulah sinyal listrik yang memicu relai menyalakan lampu koridor secara otomatis.
Tidak ada tombol yang ditekan manusia mana pun dalam seluruh peristiwa menyala itu.

**Arahan visual**



### 05. BAB · DIAM MEMATIKAN KEMBALI — Gelap hemat otomatis. — Waktu tunda sensor

**Narasi VO**

Setelah tidak ada perubahan radiasi panas terdeteksi selama waktu tunda yang diatur, sensor mematikan lampunya.
Koridor yang kembali kosong menjadi gelap dan hemat listrik kembali secara otomatis sepenuhnya.
Siklus nyala-gerak-mati inilah kenyamanan yang diberikan mata panas PIR di rumah setiap hari.

**Arahan visual**



### 06. VONIS/JAWABAN — Mata panas yang membaca gerakanmu. — Sensor gerak

**Narasi VO**

Sensor PIR pasif hanya menerima radiasi hangat tubuh yang berubah melintasi zonanya.
Lensa Fresnel membagi pandangannya agar gerakan sekecil apa pun memicu lampu.

**Arahan visual**



### 07. SESUDAHNYA — Lampu yang menyala oleh kehangatanmu. — Koridor rumah

**Narasi VO**

Tubuhmu sendiri adalah pemicu sakelar koridor yang tak terlihat itu.
Tanpa pancaran apa pun, mata inframerahnya berjaga nyaris tanpa daya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Passive infrared sensor (ensiklopedia)
  https://en.wikipedia.org/wiki/Passive_infrared_sensor
- **Wikipedia EN** — Fresnel lens (ensiklopedia)
  https://en.wikipedia.org/wiki/Fresnel_lens
- **Encyclopaedia / DIY guides** — Motion sensor lights — how they work (resmi)
  https://www.energy.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±93 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±18 dtk — BAB · TAK MEMANCAR APA PUN — Hanya menerima hangat.
- ±17 dtk — BAB · LENSA MEMBAGI ZONA — Bidang pandang terpotong.
- ±17 dtk — BAB · BERGERAK MEMICU SINYAL — Lampu menyala otomatis.
- ±17 dtk — BAB · DIAM MEMATIKAN KEMBALI — Gelap hemat otomatis.
- ±10 dtk — VONIS/JAWABAN — Mata panas yang membaca gerakanmu.
- ±8 dtk — SESUDAHNYA — Lampu yang menyala oleh kehangatanmu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Mata_sensor membaca kehangatanmu. / Sensor gerak PIR menyalakan lampu saat panas tubuhmu bergerak di bidang pandangnya.

**BAB · TAK MEMANCAR APA PUN — Hanya menerima hangat.**

Sensor gerak PIR adalah perangkat pasif yang tidak memancarkan gelombang apa pun ke ruangan sama sekali. //
Ia hanya menerima radiasi panas inframerah yang dipancarkan tubuh manusia dan benda hangat lainnya. //
Sifat pasif itulah yang membuat sensor gerak koridor mengonsumsi daya nyaris nol saat berjaga.

**BAB · LENSA MEMBAGI ZONA — Bidang pandang terpotong.**

Lensa Fresnel berlekuk di depan sensor membagi ruang di depannya menjadi banyak zona pandang inframerah. //
Setiap zona memfokuskan radiasinya sendiri ke elemen piroelektrik mungil di belakang lensa tersebut. //
Pembagian zona itulah yang membuat gerakan kecil dalam ruangan langsung mengubah sinyal sensornya.

**BAB · BERGERAK MEMICU SINYAL — Lampu menyala otomatis.**

Saat manusia hangat bergerak melintasi zona-zona pandang sensor, radiasi panas yang diterimanya berubah tiba-tiba. //
Perubahan mendadak itulah sinyal listrik yang memicu relai menyalakan lampu koridor secara otomatis. //
Tidak ada tombol yang ditekan manusia mana pun dalam seluruh peristiwa menyala itu.

**BAB · DIAM MEMATIKAN KEMBALI — Gelap hemat otomatis.**

Setelah tidak ada perubahan radiasi panas terdeteksi selama waktu tunda yang diatur, sensor mematikan lampunya. //
Koridor yang kembali kosong menjadi gelap dan hemat listrik kembali secara otomatis sepenuhnya. //
Siklus nyala-gerak-mati inilah kenyamanan yang diberikan mata panas PIR di rumah setiap hari.

**VONIS/JAWABAN — Mata panas yang membaca gerakanmu.**

Sensor PIR pasif hanya menerima radiasi hangat tubuh yang berubah melintasi zonanya. //
Lensa Fresnel membagi pandangannya agar gerakan sekecil apa pun memicu lampu.

**SESUDAHNYA — Lampu yang menyala oleh kehangatanmu.**

Tubuhmu sendiri adalah pemicu sakelar koridor yang tak terlihat itu. //
Tanpa pancaran apa pun, mata inframerahnya berjaga nyaris tanpa daya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Sensor piroelektrik PIR
- Lensa Fresnel sensor gerak
- Koridor dan garasi rumah
- Radiasi panas tubuh manusia
- PIR
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
