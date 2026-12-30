# Sensor Parkir Ultrasonik — Dengung yang Mengukur Jarak

Sensor parkir mobil adalah transduser ultrasonik yang memancarkan denyutan gelombang suara berfrekuensi sangat tinggi sekitar 40 kilohertz yang tidak dapat didengar manusia. Denyutan itu merambat keluar dari bemper belakang mobil memantul pada objek di belakangnya seperti tembok atau kendaraan lain, lalu kembali ke sensor penerima pada bemper yang sama. Sirkuit mobil mengukur waktu tempuh pergi-pulang denyutan suara itu dan menghitung jarak objek dari bemper dengan presisi sentimeteran, mengubahnya menjadi bunyi bip yang semakin cepat dan rapat seiring jarak yang mendekat membahayakan saat pengemudi mundur.

Hook: Dengungnya mengukur jarak. Sensor parkir ultrasonik menghitung pantulan suaramu untuk memperingatkan benturan belakang mobil.

Status: Penjelasan ultrasonik parkir 40kHz umum; jangkauan deteksi bervariasi model sensor dan permukaan objek pantulnya.

Peringatan konten: Keselamatan parkir umum; sensor ultrasonik adalah pendamping penglihatan pengemudi bukan pengganti kaca spion dan kamera mundur sama sekali.

### 02. BAB · GELOMBANG TAK TERDENGAR — Bunyi terlalu tinggi. — 40 kilohertz dipancarkan

**Narasi VO**

Sensor parkir memancarkan denyutan gelombang suara berfrekuensi sekitar empat puluh kilohertz dari bemper belakang mobil penggunanya.
Frekuensi ultrasonik itu jauh melampau jangkauan pendengaran manusia mana pun yang berada di sekitar mobil tersebut.
Ketakterdengaran itulah yang membuat pengukuran jarak mobil bekerja diam-diam tanpa mengganggu telinga pengemudi dan pejalan kaki.

**Arahan visual**



### 03. BAB · PANTUL KEMBALI DIHITUNG — Jarak dalam sentimeter. — Waktu tempuh gema

**Narasi VO**

Denyutan ultrasonik itu merambat keluar memantul pada tembok atau kendaraan di belakang mobil lalu kembali ke sensor penerimanya.
Sirkuit mobil mengukur waktu tempuh bolak balik gema suara itu dan menghitung jarak objeknya dalam sentimeter presisi.
Semakin dekat objek di belakang, semakin pendek waktu tempuh gema yang terukur sensor parkir mobil tersebut.

**Arahan visual**



### 04. BAB · BEEP MERAPAT DEKAT — Bunyi jadi rapat. — Peringatan jarak

**Narasi VO**

Sistem mengubah jarak yang dihitung itu menjadi bunyi bip peringatan yang mengikuti kedekatan objek di belakang mobil.
Jarak jauh menghasilkan bip perlahan terputus-putus yang berubah menjadi nada kontinu rapat saat objek sangat dekat.
Bunyi rapat kontinu itulah tanda mobilmu hampir menyentuh objek di belakangnya saat pengemudi mundur dari tempat parkir.

**Arahan visual**



### 05. BAB · TITIK BUTANYA TETAP ADA — Sensor bukan mata penuh. — Sudut dan permukaan

**Narasi VO**

Sensor parkir ultrasonik memiliki titik buta pada sudut tajam dan permukaan penyerap suara seperti busa tebal di belakang mobil.
Objek tipis seperti tiang kecil atau permukaan miring dapat luput dari deteksi denyutan ultrasoniknya sama sekali.
Keterbatasan itulah alasan sensor parkir selalu menjadi pendamping kaca spion dan kamera mundur, bukan pengganti penglihatan pengemudi.

**Arahan visual**



### 06. VONIS/JAWABAN — Dengung tak terdengar mengukur ruang belakangmu. — Keselamatan parkir

**Narasi VO**

Denyutan ultrasonik 40kHz memantul dari objek belakang dan waktu tempuhnya diubah menjadi jarak sentimeteran oleh sirkuit mobil.
Bip yang merapat menjadi kontinu memperingatkan pengemudi bahwa benturan sudah sangat dekat di belakangnya.

**Arahan visual**



### 07. SESUDAHNYA — Bip yang menghitung benturan sebelum terjadi. — Mobil mundur

**Narasi VO**

Sensor parkir mendengarkan gemanya sendiri dari tembok dan kendaraan di belakang mobilmu setiap saat mundur.
Semakin rapat bipnya semakin dekat mobilmu dengan bahaya benturan di belakangnya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Ultrasonic sensor (ensiklopedia)
  https://en.wikipedia.org/wiki/Ultrasonic_sensor
- **Wikipedia EN** — Parking sensor (ensiklopedia)
  https://en.wikipedia.org/wiki/Parking_sensor
- **Britannica** — Ultrasonics — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±114 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±20 dtk — BAB · GELOMBANG TAK TERDENGAR — Bunyi terlalu tinggi.
- ±21 dtk — BAB · PANTUL KEMBALI DIHITUNG — Jarak dalam sentimeter.
- ±21 dtk — BAB · BEEP MERAPAT DEKAT — Bunyi jadi rapat.
- ±22 dtk — BAB · TITIK BUTANYA TETAP ADA — Sensor bukan mata penuh.
- ±13 dtk — VONIS/JAWABAN — Dengung tak terdengar mengukur ruang belakangmu.
- ±11 dtk — SESUDAHNYA — Bip yang menghitung benturan sebelum terjadi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dengungnya mengukur jarak. / Sensor parkir ultrasonik menghitung pantulan suaramu untuk memperingatkan benturan belakang mobil.

**BAB · GELOMBANG TAK TERDENGAR — Bunyi terlalu tinggi.**

Sensor parkir memancarkan denyutan gelombang suara berfrekuensi sekitar empat puluh kilohertz dari bemper belakang mobil penggunanya. //
Frekuensi ultrasonik itu jauh melampau jangkauan pendengaran manusia mana pun yang berada di sekitar mobil tersebut. //
Ketakterdengaran itulah yang membuat pengukuran jarak mobil bekerja diam-diam tanpa mengganggu telinga pengemudi dan pejalan kaki.

**BAB · PANTUL KEMBALI DIHITUNG — Jarak dalam sentimeter.**

Denyutan ultrasonik itu merambat keluar memantul pada tembok atau kendaraan di belakang mobil lalu kembali ke sensor penerimanya. //
Sirkuit mobil mengukur waktu tempuh bolak balik gema suara itu dan menghitung jarak objeknya dalam sentimeter presisi. //
Semakin dekat objek di belakang, semakin pendek waktu tempuh gema yang terukur sensor parkir mobil tersebut.

**BAB · BEEP MERAPAT DEKAT — Bunyi jadi rapat.**

Sistem mengubah jarak yang dihitung itu menjadi bunyi bip peringatan yang mengikuti kedekatan objek di belakang mobil. //
Jarak jauh menghasilkan bip perlahan terputus-putus yang berubah menjadi nada kontinu rapat saat objek sangat dekat. //
Bunyi rapat kontinu itulah tanda mobilmu hampir menyentuh objek di belakangnya saat pengemudi mundur dari tempat parkir.

**BAB · TITIK BUTANYA TETAP ADA — Sensor bukan mata penuh.**

Sensor parkir ultrasonik memiliki titik buta pada sudut tajam dan permukaan penyerap suara seperti busa tebal di belakang mobil. //
Objek tipis seperti tiang kecil atau permukaan miring dapat luput dari deteksi denyutan ultrasoniknya sama sekali. //
Keterbatasan itulah alasan sensor parkir selalu menjadi pendamping kaca spion dan kamera mundur, bukan pengganti penglihatan pengemudi.

**VONIS/JAWABAN — Dengung tak terdengar mengukur ruang belakangmu.**

Denyutan ultrasonik 40kHz memantul dari objek belakang dan waktu tempuhnya diubah menjadi jarak sentimeteran oleh sirkuit mobil. //
Bip yang merapat menjadi kontinu memperingatkan pengemudi bahwa benturan sudah sangat dekat di belakangnya.

**SESUDAHNYA — Bip yang menghitung benturan sebelum terjadi.**

Sensor parkir mendengarkan gemanya sendiri dari tembok dan kendaraan di belakang mobilmu setiap saat mundur. //
Semakin rapat bipnya semakin dekat mobilmu dengan bahaya benturan di belakangnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Transduser ultrasonik parkir
- Denyutan 40 kilohertz
- Bumper belakang mobil
- Waktu tempuh pantulan suara
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
