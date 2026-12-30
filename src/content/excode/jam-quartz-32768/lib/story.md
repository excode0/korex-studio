# Jam Quartz 32768 Hz — Kristal yang Berdenyut 32768 Kali

Jam tangan kuarsa modern tidak memakai bandul atau roda gigi mekanis sebagai pengatur waktu utamanya. Di dalamnya terdapat kristal kuarsa kecil yang ketika dialiri listrik bergetar pada frekuensi yang sangat stabil dan presisi, dirancang khusus bergetar tepat 32.768 kali per detik. Frekuensi yang merupakan pangkat dua dari 1024 itu dipilih karena sangat mudah dibagi dua berulang kali oleh sirkuit digital menjadi denyut satu detik yang sempurna untuk menggerakkan jarum detik jam tangan penggunanya dengan akurasi hanya meleset beberapa detik per bulan sepanjang pemakaiannya.

Hook: 32768 denyut per detik. Kristal quartz jam tanganmu bergetar tepat menjadi dasar hitungan waktu presisi pergelanganmu.

Status: Penjelasan kristal 32768 Hz jam kuarsa umum; frekuensi itu dipilih karena pembagian biner mudah oleh sirkuit digitalnya.

Peringatan konten: Pembahasan horologi kuarsa umum; baterai jam kuarsa yang habis sebaiknya diganti teknisi agar segel tahan airnya tetap terjaga baik.

### 02. BAB · KRISTAL BERGETAR LISTRIK — Tepat dan stabil. — Kuarsa piezoelektrik

**Narasi VO**

Kristal kuarsa kecil di dalam jam tangan bergetar hebat setiap kali dialiri arus listrik baterai mungilnya yang terus-menerus.
Getarannya yang sangat cepat dan ritmis itulah denyut waktu paling stabil yang dapat dibuat kristal mineral biasa.
Presisi getaran kristal itulah yang menggantikan bandul dan roda gigi jam mekanis tradisional sama sekali.

**Arahan visual**



### 03. BAB · 32768 KALI PER DETIK — Pangkat dua mudah dibagi. — Frekuensi standar industri

**Narasi VO**

Kristal jam tangan dirancang khusus bergetar tepat tiga puluh dua ribu tujuh ratus enam puluh delapan kali setiap detiknya.
Angka itu adalah dua pangkat lima belas yang dipilih industri horologi karena sangat mudah dibagi dua berulang kali.
Kemudahan pembagian biner itulah alasan angka unik 32768 menjadi standar seluruh jam kuarsa di dunia.

**Arahan visual**



### 04. BAB · DIBAGI DUA SAMPAI SATU DETIK — Jarum detik bergerak. — Sirkuit pembagi digital

**Narasi VO**

Sirkuit digital jam membagi frekuensi getaran kristal itu berulang kali menjadi dua hingga menghasilkan denyut tepat satu kali per detik.
Denyut satu detik itulah yang menggerakkan motor stepper kecil memutar jarum detik jam tangan penggunanya satu langkah setiap detiknya.
Pembagian biner berulang itulah jembatan antara getaran kristal dan gerakan jarum yang terlihat mata penggunanya.

**Arahan visual**



### 05. BAB · DETIK PER BULAN MELET — Beberapa detik sebulan. — Akurasi meleset kecil

**Narasi VO**

Akurasi jam kuarsa umumnya hanya meleset beberapa detik saja dalam sebulan penuh pemakaian penggunanya sehari-hari.
Kesalahan sekecil itu berasal dari toleransi pembuatan kristal dan perubahan suhu lingkungan yang memengaruhinya sedikit demi sedikit.
Presisi meleset detik per bulan itulah yang membuat jam kuarsa murah melampaui jam mekanis termahal sekalipun dalam ketepatan waktunya.

**Arahan visual**



### 06. VONIS/JAWABAN — 32768 denyut menjadi satu detik sempurna. — Horologi kuarsa

**Narasi VO**

Kristal kuarsa jam tangan bergetar tepat 32768 kali per detik dan sirkuit digitalnya membagi frekuensi itu berulang menjadi denyut satu detik penggerak jarumnya.
Akurasi jam kuarsa hanya meleset beberapa detik per bulan jauh melampaui jam mekanis termahal sekalipun ketepatannya.

**Arahan visual**



### 07. SESUDAHNYA — Kristal kecil penentu waktu pergelanganmu. — Pergelangan harian

**Narasi VO**

Di dalam jam tanganmu kristal kuarsa berdenyut ribuan kali per detik tanpa pernah lelah sepanjang baterainya hidup.
Pembagian binernya mengubah getaran mineral menjadi jarum detik yang bergerak teratur di depan matamu.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Quartz clock (ensiklopedia)
  https://en.wikipedia.org/wiki/Quartz_clock
- **Wikipedia EN** — Piezoelectricity (ensiklopedia)
  https://en.wikipedia.org/wiki/Piezoelectricity
- **Britannica** — Watch accuracy — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±122 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±21 dtk — BAB · KRISTAL BERGETAR LISTRIK — Tepat dan stabil.
- ±22 dtk — BAB · 32768 KALI PER DETIK — Pangkat dua mudah dibagi.
- ±22 dtk — BAB · DIBAGI DUA SAMPAI SATU DETIK — Jarum detik bergerak.
- ±21 dtk — BAB · DETIK PER BULAN MELET — Beberapa detik sebulan.
- ±16 dtk — VONIS/JAWABAN — 32768 denyut menjadi satu detik sempurna.
- ±13 dtk — SESUDAHNYA — Kristal kecil penentu waktu pergelanganmu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

32768 denyut per detik. / Kristal quartz jam tanganmu bergetar tepat menjadi dasar hitungan waktu presisi pergelanganmu.

**BAB · KRISTAL BERGETAR LISTRIK — Tepat dan stabil.**

Kristal kuarsa kecil di dalam jam tangan bergetar hebat setiap kali dialiri arus listrik baterai mungilnya yang terus-menerus. //
Getarannya yang sangat cepat dan ritmis itulah denyut waktu paling stabil yang dapat dibuat kristal mineral biasa. //
Presisi getaran kristal itulah yang menggantikan bandul dan roda gigi jam mekanis tradisional sama sekali.

**BAB · 32768 KALI PER DETIK — Pangkat dua mudah dibagi.**

Kristal jam tangan dirancang khusus bergetar tepat tiga puluh dua ribu tujuh ratus enam puluh delapan kali setiap detiknya. //
Angka itu adalah dua pangkat lima belas yang dipilih industri horologi karena sangat mudah dibagi dua berulang kali. //
Kemudahan pembagian biner itulah alasan angka unik 32768 menjadi standar seluruh jam kuarsa di dunia.

**BAB · DIBAGI DUA SAMPAI SATU DETIK — Jarum detik bergerak.**

Sirkuit digital jam membagi frekuensi getaran kristal itu berulang kali menjadi dua hingga menghasilkan denyut tepat satu kali per detik. //
Denyut satu detik itulah yang menggerakkan motor stepper kecil memutar jarum detik jam tangan penggunanya satu langkah setiap detiknya. //
Pembagian biner berulang itulah jembatan antara getaran kristal dan gerakan jarum yang terlihat mata penggunanya.

**BAB · DETIK PER BULAN MELET — Beberapa detik sebulan.**

Akurasi jam kuarsa umumnya hanya meleset beberapa detik saja dalam sebulan penuh pemakaian penggunanya sehari-hari. //
Kesalahan sekecil itu berasal dari toleransi pembuatan kristal dan perubahan suhu lingkungan yang memengaruhinya sedikit demi sedikit. //
Presisi meleset detik per bulan itulah yang membuat jam kuarsa murah melampaui jam mekanis termahal sekalipun dalam ketepatan waktunya.

**VONIS/JAWABAN — 32768 denyut menjadi satu detik sempurna.**

Kristal kuarsa jam tangan bergetar tepat 32768 kali per detik dan sirkuit digitalnya membagi frekuensi itu berulang menjadi denyut satu detik penggerak jarumnya. //
Akurasi jam kuarsa hanya meleset beberapa detik per bulan jauh melampaui jam mekanis termahal sekalipun ketepatannya.

**SESUDAHNYA — Kristal kecil penentu waktu pergelanganmu.**

Di dalam jam tanganmu kristal kuarsa berdenyut ribuan kali per detik tanpa pernah lelah sepanjang baterainya hidup. //
Pembagian binernya mengubah getaran mineral menjadi jarum detik yang bergerak teratur di depan matamu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Kristal quartz 32768 Hz
- Sirkuit pembagi biner
- Jam tangan pergelangan harian
- Frekuensi 32768 hertz jam
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
