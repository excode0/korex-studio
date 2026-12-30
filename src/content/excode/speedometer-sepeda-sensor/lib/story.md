# Speedometer Sepeda Sensor Reed — Magnet yang Menghitung Putaran

Speedometer sepeda nirkabel bekerja dengan sepasang sensor magnetik sederhana. Sebuah magnet kecil dibaut pada jari-jari roda depan sepeda dan sensor reed dipasang pada garpu depan tepat di jalur lintasan magnet itu setiap putaran roda. Setiap kali magnet melintasi sensor reed, kontak listrik di dalam sensor itu menutup sesaat mengirimkan satu denyut pulsa ke komputer speedometer di setang sepeda penggunanya. Komputer itu menghitung denyut-denyut putaran roda per waktu menjadi kecepatan sepeda dan menjumlahkannya menjadi jarak tempuh kayuhan pengendara sepeda tersebut sepanjang perjalanannya.

Hook: Magnetmu dihitung putarannya. Sensor reed speedometer sepeda menghitung lewat magnet jarimu menjadi kecepatan dan jarak kayuhanmu.

Status: Penjelasan sensor reed speedometer sepeda umum; kalibrasi lingkar roda yang benar diperlukan untuk akurasi kecepatan dan jaraknya.

Peringatan konten: Keselamatan bersepeda umum; speedometer sepeda adalah alat bantu informasi bukan pengganti kewaspadaan pengendara terhadap lalu lintas jalannya.

### 02. BAB · MAGNET MELINTAS GARPU — Kontak reed menutup. — Satu putaran satu pulsa

**Narasi VO**

Magnet kecil yang dibaut pada jari-jari roda depan sepeda melintasi sensor reed yang dipasang pada garpu depan sepedanya.
Setiap lintasan magnet itu menutup kontak listrik reed switch sesaat mengirimkan satu denyut pulsa ke komputer speedometernya.
Satu pulsa per putaran itulah denyut hitung dasar seluruh pengukuran kecepatan sepeda nirkabel penggunanya.

**Arahan visual**



### 03. BAB · KOMPUTER MENGHITUNG FREKUENSI — Waktu antar pulsa diukur. — Denyut jadi kecepatan

**Narasi VO**

Komputer speedometer di setang menghitung berapa denyut pulsa reed yang diterimanya dalam satu satuan waktu tertentu.
Frekuensi denyut yang tinggi berarti roda berputar cepat dan kecepatan sepeda penggunanya pun tinggi pada saat itu juga.
Pengubahan frekuensi pulsa menjadi kecepatan itulah matematika dasar seluruh speedometer sepeda nirkabel modern penggunanya.

**Arahan visual**



### 04. BAB · JUMLAH PULSA JADI JARAK — Jarak tempuh terkumpul. — Keliling roda dikali putaran

**Narasi VO**

Komputer speedometer menjumlahkan seluruh denyut pulsa putaran roda sepanjang perjalanan dan mengalikannya dengan keliling roda yang dikalibrasi penggunanya.
Hasil perkalian itulah jarak tempuh kayuhan sepeda yang ditampilkan komputer speedometer di setang pengendaranya setiap saat.
Kalibrasi keliling roda yang benar itulah penentu akurasi seluruh kecepatan dan jarak speedometer sepeda nirkabel penggunanya.

**Arahan visual**



### 05. BAB · BATERAI KECIL TAHUNAN — Hidup bertahun-tahun. — Hemat daya pulsa

**Narasi VO**

Sensor reed dan komputer speedometer sepeda mengonsumsi daya sangat kecil sehingga baterai koinnya bertahan bertahun-tahun lamanya.
Setiap pulsa magnet yang lewat hanya sesaat mengonsumsi daya yang nyaris tidak terasa oleh baterai mungilnya itu sama sekali.
Keiritan daya pulsa itulah yang membuat speedometer sepeda nirkabel bertahan bertahun-tahun tanpa diganti baterainya sama sekali.

**Arahan visual**



### 06. VONIS/JAWABAN — Satu magnet, satu denyut, satu kecepatan. — Sensor sepeda

**Narasi VO**

Magnet jari roda sepeda melintasi sensor reed garpu depan setiap putaran mengirimkan denyut pulsa yang dihitung komputer speedometer setang menjadi kecepatan dan jarak kayuhan penggunanya.
Kalibrasi keliling roda yang benar menentukan akurasi seluruh pengukuran kecepatan dan jarak tempuh sepeda nirkabel tersebut.

**Arahan visual**



### 07. SESUDAHNYA — Putaran rodamu menjadi angka di setang. — Setang sepeda

**Narasi VO**

Speedometer sepeda adalah penghitung denyut magnetik yang mengubah setiap putaran rodamu menjadi kecepatan dan kilometer kayuhan yang ditampilkan layarnya.
Sensor reed mungil di garpu depanmu adalah jantung penghitung seluruh perjalanan bersepeda penggunanya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Reed switch (ensiklopedia)
  https://en.wikipedia.org/wiki/Reed_switch
- **Wikipedia EN** — Bicycle computer (ensiklopedia)
  https://en.wikipedia.org/wiki/Bicycle_computer
- **Britannica** — Hall effect sensor — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±119 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±20 dtk — BAB · MAGNET MELINTAS GARPU — Kontak reed menutup.
- ±20 dtk — BAB · KOMPUTER MENGHITUNG FREKUENSI — Waktu antar pulsa diukur.
- ±21 dtk — BAB · JUMLAH PULSA JADI JARAK — Jarak tempuh terkumpul.
- ±21 dtk — BAB · BATERAI KECIL TAHUNAN — Hidup bertahun-tahun.
- ±17 dtk — VONIS/JAWABAN — Satu magnet, satu denyut, satu kecepatan.
- ±13 dtk — SESUDAHNYA — Putaran rodamu menjadi angka di setang.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Magnetmu dihitung putarannya. / Sensor reed speedometer sepeda menghitung lewat magnet jarimu menjadi kecepatan dan jarak kayuhanmu.

**BAB · MAGNET MELINTAS GARPU — Kontak reed menutup.**

Magnet kecil yang dibaut pada jari-jari roda depan sepeda melintasi sensor reed yang dipasang pada garpu depan sepedanya. //
Setiap lintasan magnet itu menutup kontak listrik reed switch sesaat mengirimkan satu denyut pulsa ke komputer speedometernya. //
Satu pulsa per putaran itulah denyut hitung dasar seluruh pengukuran kecepatan sepeda nirkabel penggunanya.

**BAB · KOMPUTER MENGHITUNG FREKUENSI — Waktu antar pulsa diukur.**

Komputer speedometer di setang menghitung berapa denyut pulsa reed yang diterimanya dalam satu satuan waktu tertentu. //
Frekuensi denyut yang tinggi berarti roda berputar cepat dan kecepatan sepeda penggunanya pun tinggi pada saat itu juga. //
Pengubahan frekuensi pulsa menjadi kecepatan itulah matematika dasar seluruh speedometer sepeda nirkabel modern penggunanya.

**BAB · JUMLAH PULSA JADI JARAK — Jarak tempuh terkumpul.**

Komputer speedometer menjumlahkan seluruh denyut pulsa putaran roda sepanjang perjalanan dan mengalikannya dengan keliling roda yang dikalibrasi penggunanya. //
Hasil perkalian itulah jarak tempuh kayuhan sepeda yang ditampilkan komputer speedometer di setang pengendaranya setiap saat. //
Kalibrasi keliling roda yang benar itulah penentu akurasi seluruh kecepatan dan jarak speedometer sepeda nirkabel penggunanya.

**BAB · BATERAI KECIL TAHUNAN — Hidup bertahun-tahun.**

Sensor reed dan komputer speedometer sepeda mengonsumsi daya sangat kecil sehingga baterai koinnya bertahan bertahun-tahun lamanya. //
Setiap pulsa magnet yang lewat hanya sesaat mengonsumsi daya yang nyaris tidak terasa oleh baterai mungilnya itu sama sekali. //
Keiritan daya pulsa itulah yang membuat speedometer sepeda nirkabel bertahan bertahun-tahun tanpa diganti baterainya sama sekali.

**VONIS/JAWABAN — Satu magnet, satu denyut, satu kecepatan.**

Magnet jari roda sepeda melintasi sensor reed garpu depan setiap putaran mengirimkan denyut pulsa yang dihitung komputer speedometer setang menjadi kecepatan dan jarak kayuhan penggunanya. //
Kalibrasi keliling roda yang benar menentukan akurasi seluruh pengukuran kecepatan dan jarak tempuh sepeda nirkabel tersebut.

**SESUDAHNYA — Putaran rodamu menjadi angka di setang.**

Speedometer sepeda adalah penghitung denyut magnetik yang mengubah setiap putaran rodamu menjadi kecepatan dan kilometer kayuhan yang ditampilkan layarnya. //
Sensor reed mungil di garpu depanmu adalah jantung penghitung seluruh perjalanan bersepeda penggunanya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Sensor reed speedometer sepeda
- Magnet jari roda sepeda
- Setang sepeda pengendara
- Kalibrasi lingkar roda sepeda
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
