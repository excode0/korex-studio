# Kamera Digital — Sensor yang Menghitung Cahaya

Sensor gambar CMOS modern mengubah cahaya menjadi muatan listrik di fotodioda tiap piksel, dibaca sebagai tegangan lalu didigitalkan (ADC). Filter warna Bayer (merah, hijau, biru) di atas piksel membuat tiap lokasi hanya merekam satu warna, dan proses demosaicing merekonstruksi warna penuh di tiap piksel. Ukuran piksel dan sensor sama pentingnya dengan jumlah megapiksel.

Hook: Kamera ponselmu tidak melihat gambar — ia menghitung foton. Jutaan sumur kecil di sensor CMOS mengubah cahaya menjadi tegangan, lalu angka. Warna dipilah filter Bayer: hanya 1 warna per piksel, sisanya ditebak algoritma. Jadi foto yang kamu lihat itu hitungan, atau tebakan?

Status: Prinsip CMOS dan Bayer adalah teknologi standar kamera modern; ukuran dan kinerja tiap sensor bervariasi antarprodusen.

Peringatan konten: Konten edukasi pencitraan digital. Sensor kamera dijelaskan sebagai pengubah cahaya menjadi data.

### 02. BAB · FOTON JADI ANGKA — Menghitung cahaya. — Sumur fotodioda

**Narasi VO**

Setiap piksel sensor adalah sumur kecil penangkap foton.
Semakin banyak foton terkumpul, semakin besar tegangan yang terbaca.
Kamera pertama-tama adalah mesin hitung cahaya yang sangat teliti.

**Arahan visual**



### 03. BAB · WARNA DIPILAH DULU — Satu warna per piksel. — Filter Bayer RGGB

**Narasi VO**

Di atas tiap piksel duduk filter merah, hijau, atau biru dalam pola Bayer.
Sensor hanya merekam satu warna pada tiap lokasi piksel.
Warna lengkap di piksel tetangga harus ditebak dari data sekitarnya.

**Arahan visual**



### 04. BAB · ANGKA MENJADI GAMBAR — Tegangan ke nilai. — Pembacaan chip

**Narasi VO**

Chip pembacaan mengubah tegangan tiap piksel menjadi angka digital.
Prosesor kamera lalu menyusun angka itu menjadi gambar utuh.
Foto yang kamu lihat adalah hasil hitung, bukan tangkapan langsung.

**Arahan visual**



### 05. BAB · MEGAPIKSEL BUKAN SEGALANYA — Lebih besar lebih banyak cahaya. — Ukuran piksel penting

**Narasi VO**

Piksel yang lebih besar menangkap lebih banyak foton per piksel.
Itu sebabnya kamera bersensor besar unggul di cahaya redup.
Jumlah piksel hanyalah satu angka dari banyak penentu kualitas.

**Arahan visual**



### 06. VONIS/JAWABAN — Mata yang menghitung, bukan melihat. — Pencitraan Digital

**Narasi VO**

CMOS mengubah foton menjadi angka; Bayer memilah warna; algoritma menyatukannya.
Fotomu adalah aritmetika cahaya yang berhasil menyamar sebagai gambar.

**Arahan visual**



### 07. SESUDAHNYA — Komputasi mengambil alih. — Komputasi Citra

**Narasi VO**

Kamera modern menggabungkan banyak bingkai dan menebak detail dengan AI.
Sensornya tetap menghitung — sisanya makin banyak tebakan cerdas.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Image sensor (ensiklopedia)
  https://en.wikipedia.org/wiki/Image_sensor
- **Wikipedia EN** — Bayer filter (ensiklopedia)
  https://en.wikipedia.org/wiki/Bayer_filter
- **Britannica** — CMOS — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±81 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±11 dtk — BAB · FOTON JADI ANGKA — Menghitung cahaya.
- ±13 dtk — BAB · WARNA DIPILAH DULU — Satu warna per piksel.
- ±12 dtk — BAB · ANGKA MENJADI GAMBAR — Tegangan ke nilai.
- ±12 dtk — BAB · MEGAPIKSEL BUKAN SEGALANYA — Lebih besar lebih banyak cahaya.
- ±8 dtk — VONIS/JAWABAN — Mata yang menghitung, bukan melihat.
- ±8 dtk — SESUDAHNYA — Komputasi mengambil alih.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Kamera ponselmu tidak melihat gambar — ia menghitung foton. / Jutaan sumur kecil di sensor CMOS mengubah cahaya menjadi tegangan, lalu angka. / Warna dipilah filter Bayer: hanya 1 warna per piksel, sisanya ditebak algoritma. / Jadi foto yang kamu lihat itu hitungan, atau tebakan?

**BAB · FOTON JADI ANGKA — Menghitung cahaya.**

Setiap piksel sensor adalah sumur kecil penangkap foton. //
Semakin banyak foton terkumpul, semakin besar tegangan yang terbaca. //
Kamera pertama-tama adalah mesin hitung cahaya yang sangat teliti.

**BAB · WARNA DIPILAH DULU — Satu warna per piksel.**

Di atas tiap piksel duduk filter merah, hijau, atau biru dalam pola Bayer. //
Sensor hanya merekam satu warna pada tiap lokasi piksel. //
Warna lengkap di piksel tetangga harus ditebak dari data sekitarnya.

**BAB · ANGKA MENJADI GAMBAR — Tegangan ke nilai.**

Chip pembacaan mengubah tegangan tiap piksel menjadi angka digital. //
Prosesor kamera lalu menyusun angka itu menjadi gambar utuh. //
Foto yang kamu lihat adalah hasil hitung, bukan tangkapan langsung.

**BAB · MEGAPIKSEL BUKAN SEGALANYA — Lebih besar lebih banyak cahaya.**

Piksel yang lebih besar menangkap lebih banyak foton per piksel. //
Itu sebabnya kamera bersensor besar unggul di cahaya redup. //
Jumlah piksel hanyalah satu angka dari banyak penentu kualitas.

**VONIS/JAWABAN — Mata yang menghitung, bukan melihat.**

CMOS mengubah foton menjadi angka; Bayer memilah warna; algoritma menyatukannya. //
Fotomu adalah aritmetika cahaya yang berhasil menyamar sebagai gambar.

**SESUDAHNYA — Komputasi mengambil alih.**

Kamera modern menggabungkan banyak bingkai dan menebak detail dengan AI. //
Sensornya tetap menghitung — sisanya makin banyak tebakan cerdas.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Sensor CMOS
- Filter Bayer
- Ponsel dan kamera mirrorless
- Demosaicing piksel
- AI
- CMOS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
