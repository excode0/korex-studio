# Joystick Analog Potensio — Tuas yang Mengubah Resistansi

Joystick analog klasik memakai potensiometer putar yang porosnya terhubung langsung ke tuasnya. Saat tuas dimiringkan ke kiri, poros potensiometer berputar ke satu arah sehingga titik kontak gesernya bergerak sepanjang elemen resistif menghasilkan nilai resistansi yang berubah proporsional dengan kemiringan tuas tersebut. Sirkuit gim membaca nilai resistansi yang berubah itu sebagai input arah kontinu dari nol hingga maksimum, berbeda dengan tombol digital yang hanya mengenal dua keadaan tekan-lepas yang tegas baginya.

Hook: Tuismu menggeser resistansi listrik. Potensiometer joystick analog mengubah kemiringan tuasmu menjadi sinyal arah gim.

Status: Penjelasan potensiometer analog joystick klasik umum; stik modern Hall effect memakai magnet tanpa kontak geser yang aus.

Peringatan konten: Pembahasan periferal gim umum; potensiometer aus dapat menyebabkan drift stik yang diperbaiki dengan pembersihan atau penggantian sensornya.

### 02. BAB · TUAS MEMUTAR POROSNYA — Putaran kecil tuas. — Potensiometer terhubung

**Narasi VO**

Poros potensiometer joystick terhubung mekanis langsung ke batang tuas yang dipegang pemain gim di tangannya.
Setiap kemiringan tuas ke arah mana pun memutar poros potensiometer itu sebesar sudut kemiringannya pula.
Hubungan mekanis langsung itulah yang mengubah gerakan tangan pemain menjadi putaran sensor resistifnya.

**Arahan visual**



### 03. BAB · PENYAPU BERGESER RESISTANSI — Nilai berubah proporsional. — Kontak geser bergerak

**Narasi VO**

Penyapu kontak di dalam potensiometer bergerak sepanjang elemen resistif karbon mengikuti putaran poros tuasnya.
Pergerakan penyapu itu mengubah resistansi total yang terbaca sirkuit gim secara proporsional dengan kemiringan tuasnya.
Resistansi kontinu itulah sinyal analog yang membedakan miring kecil dari miring penuh tuasnya.

**Arahan visual**



### 04. BAB · TENGAH NETRAL DUA ARAH — Tidak ada arah dipilih. — Titik nol stik

**Narasi VO**

Potensiometer ganda di kedua sumbu joystick masing-masing memiliki titik tengah resistansi netralnya sendiri.
Pada titik tengah itulah karakter gim tetap diam tidak bergerak ke arah mana pun oleh stik analognya.
Akurasi titik tengah itulah yang paling terasa oleh pemain saat stik mulai mengalami drift karena aus.

**Arahan visual**



### 05. BAB · AUS PENYEBAB DRIFT STIK — Karakter bergerak sendiri. — Kontak aus lama

**Narasi VO**

Elemen resistif dan penyapu kontak potensiometer joystick aus seiring ribuan gerakan tuas pemain gim bertahun-tahun.
Keausan itu membuat titik tengahnya bergeser sehingga karakter gim bergerak sendiri tanpa tuas disentuh pemainnya.
Drift stik yang mengganggu itulah penyakit usia tua potensiometer analog yang paling dikenal para pemain gim.

**Arahan visual**



### 06. VONIS/JAWABAN — Kemiringan tuas menjadi resistansi. — Periferal gim

**Narasi VO**

Potensiometer putar joystick mengubah sudut kemiringan tuas menjadi nilai resistansi kontinu yang dibaca sirkuit gim.
Titik tengah netral kedua sumbunya adalah posisi diam seluruh karakter gim penggunanya.

**Arahan visual**



### 07. SESUDAHNYA — Stik analog yang aus menari sendiri. — Kontroler gim

**Narasi VO**

Penyapu aus membuat karakter gim bergerak tanpa disentuh tuasnya sama sekali oleh pemain.
Resistansi tuas yang berubah itulah bahasa arah yang dipahami seluruh konsol gim modern.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Potentiometer (ensiklopedia)
  https://en.wikipedia.org/wiki/Potentiometer
- **Wikipedia EN** — Joystick analog stick (ensiklopedia)
  https://en.wikipedia.org/wiki/Joystick
- **Wikipedia EN** — Game controller analog stick — history (ensiklopedia)
  https://en.wikipedia.org/wiki/Analog_stick


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±101 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±18 dtk — BAB · TUAS MEMUTAR POROSNYA — Putaran kecil tuas.
- ±17 dtk — BAB · PENYAPU BERGESER RESISTANSI — Nilai berubah proporsional.
- ±19 dtk — BAB · TENGAH NETRAL DUA ARAH — Tidak ada arah dipilih.
- ±19 dtk — BAB · AUS PENYEBAB DRIFT STIK — Karakter bergerak sendiri.
- ±11 dtk — VONIS/JAWABAN — Kemiringan tuas menjadi resistansi.
- ±11 dtk — SESUDAHNYA — Stik analog yang aus menari sendiri.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Tuismu menggeser resistansi listrik. / Potensiometer joystick analog mengubah kemiringan tuasmu menjadi sinyal arah gim.

**BAB · TUAS MEMUTAR POROSNYA — Putaran kecil tuas.**

Poros potensiometer joystick terhubung mekanis langsung ke batang tuas yang dipegang pemain gim di tangannya. //
Setiap kemiringan tuas ke arah mana pun memutar poros potensiometer itu sebesar sudut kemiringannya pula. //
Hubungan mekanis langsung itulah yang mengubah gerakan tangan pemain menjadi putaran sensor resistifnya.

**BAB · PENYAPU BERGESER RESISTANSI — Nilai berubah proporsional.**

Penyapu kontak di dalam potensiometer bergerak sepanjang elemen resistif karbon mengikuti putaran poros tuasnya. //
Pergerakan penyapu itu mengubah resistansi total yang terbaca sirkuit gim secara proporsional dengan kemiringan tuasnya. //
Resistansi kontinu itulah sinyal analog yang membedakan miring kecil dari miring penuh tuasnya.

**BAB · TENGAH NETRAL DUA ARAH — Tidak ada arah dipilih.**

Potensiometer ganda di kedua sumbu joystick masing-masing memiliki titik tengah resistansi netralnya sendiri. //
Pada titik tengah itulah karakter gim tetap diam tidak bergerak ke arah mana pun oleh stik analognya. //
Akurasi titik tengah itulah yang paling terasa oleh pemain saat stik mulai mengalami drift karena aus.

**BAB · AUS PENYEBAB DRIFT STIK — Karakter bergerak sendiri.**

Elemen resistif dan penyapu kontak potensiometer joystick aus seiring ribuan gerakan tuas pemain gim bertahun-tahun. //
Keausan itu membuat titik tengahnya bergeser sehingga karakter gim bergerak sendiri tanpa tuas disentuh pemainnya. //
Drift stik yang mengganggu itulah penyakit usia tua potensiometer analog yang paling dikenal para pemain gim.

**VONIS/JAWABAN — Kemiringan tuas menjadi resistansi.**

Potensiometer putar joystick mengubah sudut kemiringan tuas menjadi nilai resistansi kontinu yang dibaca sirkuit gim. //
Titik tengah netral kedua sumbunya adalah posisi diam seluruh karakter gim penggunanya.

**SESUDAHNYA — Stik analog yang aus menari sendiri.**

Penyapu aus membuat karakter gim bergerak tanpa disentuh tuasnya sama sekali oleh pemain. //
Resistansi tuas yang berubah itulah bahasa arah yang dipahami seluruh konsol gim modern.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Potensiometer joystick analog
- Kontak geser potensiometer
- Kontroler gim konsol
- Titik tengah netral stik analog
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
