# Kompor Gas Termokopel — Api yang Tahu Sendiri Padam

Di belakang kenop kompor gas terdapat penjaga api kecil bernama termokopel. Ujung logamnya dipanaskan api pilot terus-menerus dan menghasilkan tegangan listrik milivolt kecil berdasar efek Seebeck, yang cukup untuk menahan katup gas tetap terbuka melawan pegas penutupnya. Bila api padam karena tumpahan atau angin, ujung termokopel mendingin, tegangannya memudar, dan pegas menutup katup gas otomatis dalam puluhan detik. Pengaman pasif tanpa baterai ini mencegah gas tak terbakar mengalir memenuhi dapur setiap kali api mati tak sengaja.

Hook: Api padam, gas berhenti sendiri. Termokopel kompor gas menghasilkan listrik dari panas api untuk menjaga katupnya terbuka.

Status: Prinsip termokopel Seebeck dan katup pengaman gas adalah standar kompor gas modern; waktu respons bervariasi model perangkatnya.

Peringatan konten: Keselamatan kompor gas umum; bau gas kuat harus segera ditanggapi dengan ventilasi dan mematikan sumber api sesuai panduan keselamatan setempat.

### 02. BAB · PILOT YANG TAK PERNAH PADAM — Ujung logam dipanaskan. — Api kecil siaga

**Narasi VO**

Di belakang setiap tungku kompor gas modern menyala api pilot kecil yang biasanya tak terlihat jelas pengguna.
Ujung termokopel ditempatkan tepat di lidah api pilot itu sepanjang waktu kompor siap digunakan.
Pemanasan tanpa henti inilah yang menjaga penjaga logam kecil itu selalu siap bekerja.

**Arahan visual**



### 03. BAB · PANAS JADI MILIVOLT — Listrik dari suhu. — Efek Seebeck

**Narasi VO**

Perbedaan suhu antara ujung panas dan dingin termokopel menghasilkan tegangan listrik milivolt kecil berdasar efek Seebeck.
Tegangan kecil itu cukup kuat untuk menarik penahan katup gas melawan gaya pegas penutupnya.
Listrik api itulah yang secara harfiah menahan katup gas tetap terbuka selama api menyala.

**Arahan visual**



### 04. BAB · API MATI, KATUP MENUTUP — Gas berhenti sendiri. — Pengaman pasif

**Narasi VO**

Bila api padam karena tumpahan atau embusan angin, ujung termokopel perlahan mendingin dan tegangannya memudar.
Pegas penutup kemudian mengambil alih dan menutup katup gas otomatis dalam puluhan detik saja.
Gas tak terbakar berhenti mengalir tanpa perlu baterai, tombol, atau campur tangan pengguna.

**Arahan visual**



### 05. BAB · TANPA BATERAI SELAMANYA — Panas adalah dayanya sendiri. — Pengaman pasif murni

**Narasi VO**

Seluruh sistem pengaman itu tidak membutuhkan baterai, colokan listrik, maupun sirkuit elektronik aktif sama sekali.
Panas api itu sendiri yang menggerakkan listrik penjaganya secara langsung setiap saat digunakan.
Termokopel adalah pengaman fail-safe paling elegan yang pernah dipasang di dapur rumah tangga.

**Arahan visual**



### 06. VONIS/JAWABAN — Api menjaga katupnya sendiri. — Keselamatan dapur

**Narasi VO**

Panas pilot menghasilkan milivolt Seebeck yang menahan katup gas kompor tetap terbuka.
Api padam membuat tegangan memudar dan katup menutup otomatis tanpa baterai.

**Arahan visual**



### 07. SESUDAHNYA — Penjaga kecil tanpa baterai di setiap tungku. — Kompor gas rumah

**Narasi VO**

Termokopel adalah pengaman pasif yang bekerja hanya dari panas api itu sendiri.
Gas berhenti mengalir sendiri sebelum dapur dipenuhi bahayanya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Thermocouple (ensiklopedia)
  https://en.wikipedia.org/wiki/Thermocouple
- **Wikipedia EN** — Seebeck effect (ensiklopedia)
  https://en.wikipedia.org/wiki/Seebeck_effect
- **CSA Group** — Gas stove safety — thermocouple standards (resmi)
  https://www.csagroup.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±95 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±18 dtk — BAB · PILOT YANG TAK PERNAH PADAM — Ujung logam dipanaskan.
- ±18 dtk — BAB · PANAS JADI MILIVOLT — Listrik dari suhu.
- ±17 dtk — BAB · API MATI, KATUP MENUTUP — Gas berhenti sendiri.
- ±17 dtk — BAB · TANPA BATERAI SELAMANYA — Panas adalah dayanya sendiri.
- ±10 dtk — VONIS/JAWABAN — Api menjaga katupnya sendiri.
- ±8 dtk — SESUDAHNYA — Penjaga kecil tanpa baterai di setiap tungku.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Api padam, gas berhenti sendiri. / Termokopel kompor gas menghasilkan listrik dari panas api untuk menjaga katupnya terbuka.

**BAB · PILOT YANG TAK PERNAH PADAM — Ujung logam dipanaskan.**

Di belakang setiap tungku kompor gas modern menyala api pilot kecil yang biasanya tak terlihat jelas pengguna. //
Ujung termokopel ditempatkan tepat di lidah api pilot itu sepanjang waktu kompor siap digunakan. //
Pemanasan tanpa henti inilah yang menjaga penjaga logam kecil itu selalu siap bekerja.

**BAB · PANAS JADI MILIVOLT — Listrik dari suhu.**

Perbedaan suhu antara ujung panas dan dingin termokopel menghasilkan tegangan listrik milivolt kecil berdasar efek Seebeck. //
Tegangan kecil itu cukup kuat untuk menarik penahan katup gas melawan gaya pegas penutupnya. //
Listrik api itulah yang secara harfiah menahan katup gas tetap terbuka selama api menyala.

**BAB · API MATI, KATUP MENUTUP — Gas berhenti sendiri.**

Bila api padam karena tumpahan atau embusan angin, ujung termokopel perlahan mendingin dan tegangannya memudar. //
Pegas penutup kemudian mengambil alih dan menutup katup gas otomatis dalam puluhan detik saja. //
Gas tak terbakar berhenti mengalir tanpa perlu baterai, tombol, atau campur tangan pengguna.

**BAB · TANPA BATERAI SELAMANYA — Panas adalah dayanya sendiri.**

Seluruh sistem pengaman itu tidak membutuhkan baterai, colokan listrik, maupun sirkuit elektronik aktif sama sekali. //
Panas api itu sendiri yang menggerakkan listrik penjaganya secara langsung setiap saat digunakan. //
Termokopel adalah pengaman fail-safe paling elegan yang pernah dipasang di dapur rumah tangga.

**VONIS/JAWABAN — Api menjaga katupnya sendiri.**

Panas pilot menghasilkan milivolt Seebeck yang menahan katup gas kompor tetap terbuka. //
Api padam membuat tegangan memudar dan katup menutup otomatis tanpa baterai.

**SESUDAHNYA — Penjaga kecil tanpa baterai di setiap tungku.**

Termokopel adalah pengaman pasif yang bekerja hanya dari panas api itu sendiri. //
Gas berhenti mengalir sendiri sebelum dapur dipenuhi bahayanya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Termokopel kompor gas
- Katup pengaman gas
- Dapur rumah pengguna gas
- Efek Seebeck termokopel
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
