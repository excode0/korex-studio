# Charger Cepat USB-PD — Watt yang Dinegosiasikan

Pengisian cepat modern tidak sekadar menyambungkan kabel berkabel tebal. USB Power Delivery (USB-PD) melakukan negosiasi digital antara charger dan perangkat: keduanya saling bertanya tentang profil tegangan dan arus yang didukung, lalu sepakat pada tingkat aman tertinggi yang dapat diterima baterai. Negosiasi itu terjadi dalam sepersekian detik setelah colok dan dapat berubah lagi sewaktu suhu baterai naik. Kabel bersertifikat dan chip pengaman memastikan daya besar hanya mengalir bila kedua ujung benar-benar menyepakatinya.

Hook: Charger bernegosiasi watt. USB Power Delivery membuat charger dan ponsel sepakat soal daya aman sebelum mengisi cepat.

Status: Penjelasan USB-PD umum (USB-IF); profil watt spesifik bervariasi per charger, kabel, dan perangkat.

Peringatan konten: Pembahasan pengisian daya umum; gunakan kabel dan charger bersertifikat untuk menghindari kerusakan perangkat.

### 02. BAB · COLOK TIDAK LANGSUNG BESAR — Sepakat dulu soal watt. — Negosiasi awal

**Narasi VO**

Saat kabel dicolokkan, charger dan ponsel tidak langsung mengalirkan daya besar begitu saja.
Keduanya bertukar profil tegangan dan arus yang didukung melalui protokol USB-PD digital.
Baru setelah sepakat pada tingkat bersama yang aman, aliran daya besar diizinkan mengalir.

**Arahan visual**



### 03. BAB · TINGKAT AMAN TERTINGGI — Baterai menentukan batas. — Profil bersama

**Narasi VO**

Ponsel memilih profil tegangan dan arus tertinggi yang masih aman untuk baterainya dari tawaran charger.
Profil yang lebih rendah dipilih otomatis bila baterai atau kabel tidak mendukung yang tinggi.
Kesepakatan dua arah inilah yang membuat charger 65 watt aman untuk ponsel kecil sekalipun.

**Arahan visual**



### 04. BAB · PANAS MENURUNKAN DAYA — Negosiasi ulang terus. — Pengaman suhu

**Narasi VO**

Selama mengisi, perangkat terus memantau suhu baterai dan dapat menegosiasikan daya turun sewaktu-waktu.
Pengisian yang melambat pada persen akhir adalah hasil negosiasi pengaman suhu yang sama itu.
Sistem ini melindungi baterai dari kerusakan panas berkepanjangan pengisian cepat.

**Arahan visual**



### 05. BAB · KABEL IKUT BERBICARA — Kabel cerdas bersertifikat. — Chip kabel e-marker

**Narasi VO**

Kabel USB-C bersertifikat membawa chip e-marker yang memberi tahu charger kemampuan dayanya sendiri.
Tanpa chip itu, daya besar di atas batas aman kabel tidak akan pernah dinegosiasikan kedua ujung.
Kabel adalah peserta ketiga dalam negosiasi watt yang menentukan keselamatan pengisianmu.

**Arahan visual**



### 06. VONIS/JAWABAN — Watt adalah hasil kesepakatan. — Pengisian daya

**Narasi VO**

Charger, ponsel, dan kabel menegosiasikan daya aman melalui USB-PD.
Pengaman suhu menurunkan daya otomatis demi baterai.

**Arahan visual**



### 07. SESUDAHNYA — Colok cepat yang dinegosiasikan. — USB-C modern

**Narasi VO**

Sepersekian detik perundingan digital sebelum puluhan watt mengalir.
Mengisi cepat adalah diplomasi tegangan dan arus yang aman.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — USB Power Delivery (ensiklopedia)
  https://en.wikipedia.org/wiki/USB_Power_Delivery
- **Wikipedia EN** — USB-C (ensiklopedia)
  https://en.wikipedia.org/wiki/USB-C
- **USB Implementers Forum** — USB-IF — official specifications (resmi)
  https://www.usb.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±87 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±16 dtk — BAB · COLOK TIDAK LANGSUNG BESAR — Sepakat dulu soal watt.
- ±18 dtk — BAB · TINGKAT AMAN TERTINGGI — Baterai menentukan batas.
- ±15 dtk — BAB · PANAS MENURUNKAN DAYA — Negosiasi ulang terus.
- ±17 dtk — BAB · KABEL IKUT BERBICARA — Kabel cerdas bersertifikat.
- ±7 dtk — VONIS/JAWABAN — Watt adalah hasil kesepakatan.
- ±7 dtk — SESUDAHNYA — Colok cepat yang dinegosiasikan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Charger bernegosiasi watt. / USB Power Delivery membuat charger dan ponsel sepakat soal daya aman sebelum mengisi cepat.

**BAB · COLOK TIDAK LANGSUNG BESAR — Sepakat dulu soal watt.**

Saat kabel dicolokkan, charger dan ponsel tidak langsung mengalirkan daya besar begitu saja. //
Keduanya bertukar profil tegangan dan arus yang didukung melalui protokol USB-PD digital. //
Baru setelah sepakat pada tingkat bersama yang aman, aliran daya besar diizinkan mengalir.

**BAB · TINGKAT AMAN TERTINGGI — Baterai menentukan batas.**

Ponsel memilih profil tegangan dan arus tertinggi yang masih aman untuk baterainya dari tawaran charger. //
Profil yang lebih rendah dipilih otomatis bila baterai atau kabel tidak mendukung yang tinggi. //
Kesepakatan dua arah inilah yang membuat charger 65 watt aman untuk ponsel kecil sekalipun.

**BAB · PANAS MENURUNKAN DAYA — Negosiasi ulang terus.**

Selama mengisi, perangkat terus memantau suhu baterai dan dapat menegosiasikan daya turun sewaktu-waktu. //
Pengisian yang melambat pada persen akhir adalah hasil negosiasi pengaman suhu yang sama itu. //
Sistem ini melindungi baterai dari kerusakan panas berkepanjangan pengisian cepat.

**BAB · KABEL IKUT BERBICARA — Kabel cerdas bersertifikat.**

Kabel USB-C bersertifikat membawa chip e-marker yang memberi tahu charger kemampuan dayanya sendiri. //
Tanpa chip itu, daya besar di atas batas aman kabel tidak akan pernah dinegosiasikan kedua ujung. //
Kabel adalah peserta ketiga dalam negosiasi watt yang menentukan keselamatan pengisianmu.

**VONIS/JAWABAN — Watt adalah hasil kesepakatan.**

Charger, ponsel, dan kabel menegosiasikan daya aman melalui USB-PD. //
Pengaman suhu menurunkan daya otomatis demi baterai.

**SESUDAHNYA — Colok cepat yang dinegosiasikan.**

Sepersekian detik perundingan digital sebelum puluhan watt mengalir. //
Mengisi cepat adalah diplomasi tegangan dan arus yang aman.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Negosiasi USB-PD
- Chip pengaman baterai
- Kabel USB-C bersertifikat
- Profil daya USB-PD
- PD
- USB
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
