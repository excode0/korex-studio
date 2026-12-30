# Stopkontak Proteksi Surge — Penjaga Petir Elektronikmu

Di dalam stopkontak proteksi surge terdapat komponen varistor oksida logam atau MOV yang resistansinya berubah drastis oleh tegangan. Pada tegangan normal jaringan listrik rumah, MOV berperilaku sebagai isolator hampir sempurna yang tidak menghantarkan arus sama sekali. Saat petir atau lonjakan tegangan besar datang dari jaringan, resistansi MOV anjlok dalam nanodetik dan komponen itu mencengkeram lonjakan mematikan itu mengalirkannya aman ke kabel tanah stop elektronikmu. Pencengkeraman itulah yang melindungi televisi, komputer, dan perangkat elektronik berharga penggunanya dari kerusakan tegangan berlebih yang dapat terjadi dalam sekejap mata itu.

Hook: Petir dibuang ke tanah. Protektor surge mencengkeram lonjakan tegangan mematikan perangkat elektronikmu dari kerusakan seketika.

Status: Penjelasan MOV surge protector umum; perangkat proteksi memiliki umur pakai terbatas dan indikator yang menunjukkan perlunya penggantian.

Peringatan konten: Keselamatan listrik umum; stopkontak proteksi yang indikatornya padam sebaiknya segera diganti karena perlindungannya telah habis terpakai sebelumnya.

### 02. BAB · TEGANGAN NORMAL TERISOLASI — Tak menghantarkan apa pun. — MOV siaga diam

**Narasi VO**

Pada tegangan jaringan listrik rumah yang normal, varistor MOV di dalam stopkontak proteksi berperilaku sebagai isolator yang hampir sempurna.
Arus listrik normal mengalir langsung ke perangkat elektronik penggunanya tanpa terganggu sama sekali oleh komponen pengaman itu.
Kediaman isolator itulah keadaan siaga MOV yang melindungi stopkontak elektronik rumah tangga penggunanya setiap hari.

**Arahan visual**



### 03. BAB · LONJAKAN DATANG SEKETIKA — Tegangan melonjak gila. — Petir jaringan listrik

**Narasi VO**

Petir yang menyambar jaringan listrik atau switching besar dapat melontarkan lonjakan tegangan berlebih yang sangat besar ke rumah-rumah di jalurnya.
Lonjakan mematikan itu dapat merambat dalam nanodetik menuju perangkat elektronik yang tercolok pada stopkontak rumah penggunanya.
Kecepatan lonjakan itulah yang membuat pelindung elektronik harus bekerja dalam waktu yang nyaris tak terukur sama sekali.

**Arahan visual**



### 04. BAB · MOV MENCENGKERAM ALIR KE TANAH — Energi dibuang aman. — Resistansi anjlok drastis

**Narasi VO**

Tegangan berlebih itu membuat resistansi MOV anjlok drastis sehingga komponen pengaman itu mencengkeram lonjakan tersebut mengalirkannya ke kabel tanah.
Energi lonjakan mematikan itulah yang dibuang aman ke tanah alih-alih masuk merusak sirkuit elektronik perangkat penggunanya yang berharga.
Pencengkeraman dan pembuangan tanah itulah satu-satunya tugas seluruh protektor surge dalam hidupnya yang singkat.

**Arahan visual**



### 05. BAB · UMUR PAKAI TERBATAS — Ganti segera stopkontak. — Indikator padam tanda

**Narasi VO**

Setiap lonjakan besar yang dicengkeram MOV menghabiskan sedikit demi sedikit umur pakai komponen pengamannya itu selamanya.
Indikator lampu protektor yang padam menandakan MOV-nya telah habis kapasitas cengkeramannya dan tidak lagi melindungi perangkat.
Penggantian stopkontak proteksi yang indikatornya padam adalah satu-satunya cara memulihkan perlindungan elektronik rumah tangga penggunanya.

**Arahan visual**



### 06. VONIS/JAWABAN — MOV mencengkeram kilat untuk perangkatmu. — Keselamatan listrik

**Narasi VO**

Varistor MOV stopkontak proteksi anjlok resistansinya saat lonjakan tegangan datang mencengkeramnya mengalirkan energi mematikan itu ke tanah.
Indikator padam pada protektor menandakan umur cengkeramannya habis dan perangkatmu tak lagi terlindungi sama sekali.

**Arahan visual**



### 07. SESUDAHNYA — Penjaga kilat sekecil stopkontak. — Listrik rumah

**Narasi VO**

Protektor surge adalah pengorban diri elektronik yang menyerap lonjakan mematikan demi perangkat rumah tanggamu.
Sekali ia mencengkeram kilat besar, umur perlindungan menipisnya mulai berkurang selamanya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Surge protector (ensiklopedia)
  https://en.wikipedia.org/wiki/Surge_protector
- **Wikipedia EN** — Metal oxide varistor (ensiklopedia)
  https://en.wikipedia.org/wiki/Varistor
- **NFPA** — Electrical safety grounding — NFPA (resmi)
  https://www.nfpa.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±112 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±21 dtk — BAB · TEGANGAN NORMAL TERISOLASI — Tak menghantarkan apa pun.
- ±22 dtk — BAB · LONJAKAN DATANG SEKETIKA — Tegangan melonjak gila.
- ±21 dtk — BAB · MOV MENCENGKERAM ALIR KE TANAH — Energi dibuang aman.
- ±19 dtk — BAB · UMUR PAKAI TERBATAS — Ganti segera stopkontak.
- ±13 dtk — VONIS/JAWABAN — MOV mencengkeram kilat untuk perangkatmu.
- ±10 dtk — SESUDAHNYA — Penjaga kilat sekecil stopkontak.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Petir dibuang ke tanah. / Protektor surge mencengkeram lonjakan tegangan mematikan perangkat elektronikmu dari kerusakan seketika.

**BAB · TEGANGAN NORMAL TERISOLASI — Tak menghantarkan apa pun.**

Pada tegangan jaringan listrik rumah yang normal, varistor MOV di dalam stopkontak proteksi berperilaku sebagai isolator yang hampir sempurna. //
Arus listrik normal mengalir langsung ke perangkat elektronik penggunanya tanpa terganggu sama sekali oleh komponen pengaman itu. //
Kediaman isolator itulah keadaan siaga MOV yang melindungi stopkontak elektronik rumah tangga penggunanya setiap hari.

**BAB · LONJAKAN DATANG SEKETIKA — Tegangan melonjak gila.**

Petir yang menyambar jaringan listrik atau switching besar dapat melontarkan lonjakan tegangan berlebih yang sangat besar ke rumah-rumah di jalurnya. //
Lonjakan mematikan itu dapat merambat dalam nanodetik menuju perangkat elektronik yang tercolok pada stopkontak rumah penggunanya. //
Kecepatan lonjakan itulah yang membuat pelindung elektronik harus bekerja dalam waktu yang nyaris tak terukur sama sekali.

**BAB · MOV MENCENGKERAM ALIR KE TANAH — Energi dibuang aman.**

Tegangan berlebih itu membuat resistansi MOV anjlok drastis sehingga komponen pengaman itu mencengkeram lonjakan tersebut mengalirkannya ke kabel tanah. //
Energi lonjakan mematikan itulah yang dibuang aman ke tanah alih-alih masuk merusak sirkuit elektronik perangkat penggunanya yang berharga. //
Pencengkeraman dan pembuangan tanah itulah satu-satunya tugas seluruh protektor surge dalam hidupnya yang singkat.

**BAB · UMUR PAKAI TERBATAS — Ganti segera stopkontak.**

Setiap lonjakan besar yang dicengkeram MOV menghabiskan sedikit demi sedikit umur pakai komponen pengamannya itu selamanya. //
Indikator lampu protektor yang padam menandakan MOV-nya telah habis kapasitas cengkeramannya dan tidak lagi melindungi perangkat. //
Penggantian stopkontak proteksi yang indikatornya padam adalah satu-satunya cara memulihkan perlindungan elektronik rumah tangga penggunanya.

**VONIS/JAWABAN — MOV mencengkeram kilat untuk perangkatmu.**

Varistor MOV stopkontak proteksi anjlok resistansinya saat lonjakan tegangan datang mencengkeramnya mengalirkan energi mematikan itu ke tanah. //
Indikator padam pada protektor menandakan umur cengkeramannya habis dan perangkatmu tak lagi terlindungi sama sekali.

**SESUDAHNYA — Penjaga kilat sekecil stopkontak.**

Protektor surge adalah pengorban diri elektronik yang menyerap lonjakan mematikan demi perangkat rumah tanggamu. //
Sekali ia mencengkeram kilat besar, umur perlindungan menipisnya mulai berkurang selamanya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Varistor MOV surge
- Tanah listrik stopkontak
- Stopkontak proteksi rumah
- Lonjakan tegangan jaringan
- MOV
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
