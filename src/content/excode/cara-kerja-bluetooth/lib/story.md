# Cara Kerja Bluetooth — Sapa Jarak Pendek Tanpa Kabel

Bluetooth beroperasi pada pita bebas 2,4 GHz dengan teknik lompatan frekuensi cepat yang membagi spektrum menjadi banyak kanal kecil agar tahan interferensi. Dua perangkat pertama saling menemukan melalui siaran penemuan, lalu melakukan penyesuaian (pairing) yang menegosiasikan kunci enkripsi bersama sebelum profil seperti audio stereo A2DP atau kontrol media dibuka. Bluetooth Low Energy memakai siaran singkat hemat daya untuk sensor dan beacon yang bertahan bertahun-tahun pada satu baterai koin.

Hook: Headphone tanpa kabel terhubung. Bluetooth menemukan tetangganya lalu berpasangan untuk bertukar suara dan data jarak dekat.

Status: Penjelasan Bluetooth klasik dan BLE umum; profil dan versi bervariasi antar produk.

Peringatan konten: Pembahasan jaringan area pribadi umum; pairing perangkat sendiri adalah fitur sah produk konsumen.

### 02. BAB · MENCARI TETANGGA RADIO — Siapa di dekatku? — Penemuan perangkat

**Narasi VO**

Perangkat yang siap dipasangkan menyiarkan sinyal penemuan berkala pada kanal-kanal pita 2,4 GHz.
Perangkat lain yang mendengar siaran itu menampilkan namanya dalam daftar pasangan tersedia.
Tahap penemuan inilah yang membuat headphone tetangga muncul di daftar ponselmu.

**Arahan visual**



### 03. BAB · BERPASANGAN SEKALI — Bertukar rahasia sesi. — Negosiasi kunci

**Narasi VO**

Saat pengguna memilih perangkat, keduanya melakukan penyesuaian kriptografis untuk menegosiasikan kunci bersama.
Kunci sesi itu kemudian mengenkripsi seluruh percakapan radio mereka sesudahnya.
Pasangan yang sudah dikenal dapat menyambung otomatis tanpa negosiasi ulang penuh.

**Arahan visual**



### 04. BAB · LOMPAT KANAL TERUS — Hindari hingar bising. — Frekuensi adaptif

**Narasi VO**

Bluetooth klasik melompat antar 79 kanal kecil sebanyak 1600 kali setiap detik saat terhubung.
Lompatan cepat itu membuat koneksi tahan terhadap interferensi perangkat lain di pita yang sama.
Udara 2,4 GHz yang sesak pun tetap dilalui dengan tabrakan seminimal mungkin.

**Arahan visual**



### 05. BAB · BLE UNTUK YANG HEMAT — Baterai koin bertahun-tahun. — Low Energy

**Narasi VO**

Bluetooth Low Energy mengirim siaran singkat lalu tidur untuk sensor, beacon, dan pelacak kecil.
Hemat dayanya membuat satu baterai koin bertahan bertahun-tahun pada perangkat mungil itu.
Dua wajah bluetooth inilah yang mengisi era nirkabel jarak dekat hingga kini.

**Arahan visual**



### 06. VONIS/JAWABAN — Menemukan, berpasangan, lalu bicara. — Jaringan personal

**Narasi VO**

Penemuan radio membuka jalan bagi negosiasi kunci sesi yang aman.
Klasik untuk audio, BLE untuk sensor hemat tahunan.

**Arahan visual**



### 07. SESUDAHNYA — Udara 2,4 GHz adalah jalan pintas. — Area pribadi

**Narasi VO**

Lompatan kanal cepat menjaga percakapan jarak dekat tetap bersih.
Headphone dan sensor berbagi pita yang sama setiap hari.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Bluetooth (ensiklopedia)
  https://en.wikipedia.org/wiki/Bluetooth
- **Wikipedia EN** — Bluetooth Low Energy (ensiklopedia)
  https://en.wikipedia.org/wiki/Bluetooth_Low_Energy
- **Bluetooth SIG** — Bluetooth SIG — resmi (resmi)
  https://www.bluetooth.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · MENCARI TETANGGA RADIO — Siapa di dekatku?
- ±14 dtk — BAB · BERPASANGAN SEKALI — Bertukar rahasia sesi.
- ±17 dtk — BAB · LOMPAT KANAL TERUS — Hindari hingar bising.
- ±16 dtk — BAB · BLE UNTUK YANG HEMAT — Baterai koin bertahun-tahun.
- ±7 dtk — VONIS/JAWABAN — Menemukan, berpasangan, lalu bicara.
- ±7 dtk — SESUDAHNYA — Udara 2,4 GHz adalah jalan pintas.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Headphone tanpa kabel terhubung. / Bluetooth menemukan tetangganya lalu berpasangan untuk bertukar suara dan data jarak dekat.

**BAB · MENCARI TETANGGA RADIO — Siapa di dekatku?**

Perangkat yang siap dipasangkan menyiarkan sinyal penemuan berkala pada kanal-kanal pita 2,4 GHz. //
Perangkat lain yang mendengar siaran itu menampilkan namanya dalam daftar pasangan tersedia. //
Tahap penemuan inilah yang membuat headphone tetangga muncul di daftar ponselmu.

**BAB · BERPASANGAN SEKALI — Bertukar rahasia sesi.**

Saat pengguna memilih perangkat, keduanya melakukan penyesuaian kriptografis untuk menegosiasikan kunci bersama. //
Kunci sesi itu kemudian mengenkripsi seluruh percakapan radio mereka sesudahnya. //
Pasangan yang sudah dikenal dapat menyambung otomatis tanpa negosiasi ulang penuh.

**BAB · LOMPAT KANAL TERUS — Hindari hingar bising.**

Bluetooth klasik melompat antar 79 kanal kecil sebanyak 1600 kali setiap detik saat terhubung. //
Lompatan cepat itu membuat koneksi tahan terhadap interferensi perangkat lain di pita yang sama. //
Udara 2,4 GHz yang sesak pun tetap dilalui dengan tabrakan seminimal mungkin.

**BAB · BLE UNTUK YANG HEMAT — Baterai koin bertahun-tahun.**

Bluetooth Low Energy mengirim siaran singkat lalu tidur untuk sensor, beacon, dan pelacak kecil. //
Hemat dayanya membuat satu baterai koin bertahan bertahun-tahun pada perangkat mungil itu. //
Dua wajah bluetooth inilah yang mengisi era nirkabel jarak dekat hingga kini.

**VONIS/JAWABAN — Menemukan, berpasangan, lalu bicara.**

Penemuan radio membuka jalan bagi negosiasi kunci sesi yang aman. //
Klasik untuk audio, BLE untuk sensor hemat tahunan.

**SESUDAHNYA — Udara 2,4 GHz adalah jalan pintas.**

Lompatan kanal cepat menjaga percakapan jarak dekat tetap bersih. //
Headphone dan sensor berbagi pita yang sama setiap hari.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Headphone Bluetooth
- Beacon BLE
- Frekuensi 2,4 GHz
- Proses pairing perangkat
- BLE
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
