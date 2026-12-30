# Jam Pintar Deteksi Jantung — Fotoplethysmography di Pergelangan

Jam pintar mengukur denyut jantung dengan fotopletismografi (PPG): deretan LED hijau menyinari kulit pergelangan dan fotodioda membaca cahaya yang dipantulkan dari darah yang mengalir di bawahnya. Setiap denyut meningkatkan volume darah dan mengubah jumlah cahaya yang kembali ke sensor sesuai iramanya. Algoritma menyaring gerakan dan noise dari sinyal itu sepanjang hari untuk menghitung denyut, variabilitas, dan pola tidur pengguna, sementara versi jam tertentu juga merekam elektrokardiogram dari elektroda di bodinya.

Hook: Lampu hijau membaca denyutmu. Jam pintar menyinari pergelanganmu dan mengukur pantulan darah dari denyut jantungmu.

Status: Penjelasan PPG umum konsumer; akurasi jam pintar bervariasi dan bukan alat diagnosis medis pengganti profesional.

Peringatan konten: Pembahasan sensor wearable umum; data kesehatan jam pintar bukan diagnosis medis dan harus dikonsultasikan ke profesional bila mengkhawatirkan.

### 02. BAB · CAHAYA HIJAU MENEMBUS KULIT — Darah menyerap hijau. — LED di pergelangan

**Narasi VO**

Jam pintar menyalakan deretan LED hijau mungil yang menembus kulit pergelangan pengguna.
Hemoglobin darah menyerap cahaya hijau jauh lebih kuat daripada jaringan di sekitarnya.
Penyerapan selektif itulah kunci sensor denyut berbasis cahaya ini bekerja.

**Arahan visual**



### 03. BAB · DARAH BERDENYUT MEMANTULKAN — Irama jadi angka. — Fotodioda membaca

**Narasi VO**

Setiap denyut jantung mendorong gelombang darah yang mengubah volume di bawah kulit pergelangan.
Perubahan volume itu mengubah jumlah cahaya hijau yang dipantulkan kembali ke fotodioda.
Algoritma mengubah gelombang pantulan itu menjadi angka detak per menit pengguna.

**Arahan visual**



### 04. BAB · GERAKAN MENJADI NOISE — Berlari vs beristirahat. — Saringan algoritma

**Narasi VO**

Gerakan pergelangan saat berlari menciptakan noise besar yang mengganggu pembacaan pantulan cahaya itu.
Algoritma modern memakai akselerometer untuk menyaring noise gerakan dari sinyal denyut murni.
Penyaringan itulah yang membuat angka jam tetap masuk akal selama berolahraga berat.

**Arahan visual**



### 05. BAB · SEPANJANG HARI TERUS MEMANTAU — Pola terbentuk total. — Tidur dan aktivitas

**Narasi VO**

Jam pintar mengukur denyut terus-menerus sepanjang hari dan malam dari pergelangan pengguna.
Data itu membentuk pola tidur, istirahat, dan aktivitas yang dibaca algoritma kesehatan pengguna.
Satu sensor cahaya di pergelangan menjadi stasiun pemantau kesehatan harian modern.

**Arahan visual**



### 06. VONIS/JAWABAN — Cahaya hijau membaca darahmu. — Sensor wearable

**Narasi VO**

LED dan fotodioda mengubah pantulan denyut menjadi angka per menit.
Algoritma menyaring noise gerakan dari sinyal murninya.

**Arahan visual**



### 07. SESUDAHNYA — Pergelangan menjadi rumah sakit mini. — Teknologi kesehatan

**Narasi VO**

Jam pintar memantau denyutmu dari subuh hingga tidur setiap hari.
Pantulan cahaya hijau adalah stetoskop abad ini di pergelangan.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Photoplethysmography (ensiklopedia)
  https://en.wikipedia.org/wiki/Photoplethysmography
- **Wikipedia EN** — Heart rate monitoring smartwatch (ensiklopedia)
  https://en.wikipedia.org/wiki/Heart_rate_monitor
- **PubMed** — Wearable PPG research — PubMed (jurnal)
  https://pubmed.ncbi.nlm.nih.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±80 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±14 dtk — BAB · CAHAYA HIJAU MENEMBUS KULIT — Darah menyerap hijau.
- ±15 dtk — BAB · DARAH BERDENYUT MEMANTULKAN — Irama jadi angka.
- ±15 dtk — BAB · GERAKAN MENJADI NOISE — Berlari vs beristirahat.
- ±15 dtk — BAB · SEPANJANG HARI TERUS MEMANTAU — Pola terbentuk total.
- ±7 dtk — VONIS/JAWABAN — Cahaya hijau membaca darahmu.
- ±8 dtk — SESUDAHNYA — Pergelangan menjadi rumah sakit mini.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Lampu hijau membaca denyutmu. / Jam pintar menyinari pergelanganmu dan mengukur pantulan darah dari denyut jantungmu.

**BAB · CAHAYA HIJAU MENEMBUS KULIT — Darah menyerap hijau.**

Jam pintar menyalakan deretan LED hijau mungil yang menembus kulit pergelangan pengguna. //
Hemoglobin darah menyerap cahaya hijau jauh lebih kuat daripada jaringan di sekitarnya. //
Penyerapan selektif itulah kunci sensor denyut berbasis cahaya ini bekerja.

**BAB · DARAH BERDENYUT MEMANTULKAN — Irama jadi angka.**

Setiap denyut jantung mendorong gelombang darah yang mengubah volume di bawah kulit pergelangan. //
Perubahan volume itu mengubah jumlah cahaya hijau yang dipantulkan kembali ke fotodioda. //
Algoritma mengubah gelombang pantulan itu menjadi angka detak per menit pengguna.

**BAB · GERAKAN MENJADI NOISE — Berlari vs beristirahat.**

Gerakan pergelangan saat berlari menciptakan noise besar yang mengganggu pembacaan pantulan cahaya itu. //
Algoritma modern memakai akselerometer untuk menyaring noise gerakan dari sinyal denyut murni. //
Penyaringan itulah yang membuat angka jam tetap masuk akal selama berolahraga berat.

**BAB · SEPANJANG HARI TERUS MEMANTAU — Pola terbentuk total.**

Jam pintar mengukur denyut terus-menerus sepanjang hari dan malam dari pergelangan pengguna. //
Data itu membentuk pola tidur, istirahat, dan aktivitas yang dibaca algoritma kesehatan pengguna. //
Satu sensor cahaya di pergelangan menjadi stasiun pemantau kesehatan harian modern.

**VONIS/JAWABAN — Cahaya hijau membaca darahmu.**

LED dan fotodioda mengubah pantulan denyut menjadi angka per menit. //
Algoritma menyaring noise gerakan dari sinyal murninya.

**SESUDAHNYA — Pergelangan menjadi rumah sakit mini.**

Jam pintar memantau denyutmu dari subuh hingga tidur setiap hari. //
Pantulan cahaya hijau adalah stetoskop abad ini di pergelangan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- LED hijau PPG
- Fotodioda penerima
- Pergelangan pengguna
- Sinyal PPG denyut
- LED
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
