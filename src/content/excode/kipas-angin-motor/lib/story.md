# Kipas Angin Motor — Medan Magnet yang Berputar

Kipas angin listrik bekerja dengan motor induksi arus bolak-balik yang menciptakan medan magnet berputar di statornya. Medan berputar itu menginduksi arus pada rotor sehingga rotor ikut berputar mengejar medan tersebut tanpa kontak sikat listrik sama sekali. Baling-baling yang terpasang pada poros rotor kemudian memotong udara ruangan dan mendorongnya menjadi angin sejuk yang kita rasakan, sementara kapasitor start memberi dorongan fase awal agar motor dapat mulai berputar dari diam setiap kali sakelar dinyalakan.

Hook: Kipas berputar oleh magnet tak terlihat. Medan magnet motor induksi menyeret baling-baling menggerakkan udara kamarmu.

Status: Penjelasan motor induksi fase tunggal umum; kecepatan dan osilasi tiap model bervariasi mekanisme tambahannya.

Peringatan konten: Pembahasan keselamatan kipas umum; jangan masukkan jari ke baling-baling yang berputar dan cabut dari stopkontak saat membersihkan.

### 02. BAB · STATOR MEMBUAT MEDAN PUTAR — Magnet tak terlihat. — Arus bolak-balik

**Narasi VO**

Kumparan stator kipas dialiri arus bolak-balik yang arah magnetnya berubah terus-menerus sangat cepat.
Perubahan itu menciptakan medan magnet yang tampak berputar mengelilingi pusat motor kipas.
Medan berputar tak terlihat inilah mesin penggerak utama seluruh kipas angin listrik.

**Arahan visual**



### 03. BAB · ROTOR DISERET MEDAN — Kejar tanpa kontak. — Induksi elektromagnetik

**Narasi VO**

Medan magnet berputar stator menginduksi arus listrik di dalam batang-batang rotor aluminiumnya.
Arus induksi itu menciptakan medan sendiri yang diseret medan stator agar ikut berputar mengejarnya.
Rotor berputar tanpa sikat dan tanpa kontak listrik langsung sama sekali dengan statornya.

**Arahan visual**



### 04. BAB · BALING MEMOTONG UDARA — Angin lahir. — Poros ke baling

**Narasi VO**

Poros rotor yang berputar menggerakkan baling-baling plastik besar di depan motor kipas angin tersebut.
Bilah baling yang miring memotong udara dan mendorongnya maju sebagai angin sejuk ke ruangan.
Segera setelah inti motor berputar, penghuni ruangan merasakan angin dari bilah-bilah itu.

**Arahan visual**



### 05. BAB · KAPASITOR MEMBANTU MULAI — Dorongan putaran pertama. — Fase awal listrik

**Narasi VO**

Motor fase tunggal tidak dapat mulai berputar sendiri dari diam tanpa bantuan fase tambahan.
Kapasitor start memberi beda fase awal yang menciptakan medan putar permulaan untuk rotornya.
Sekali berputar, motor induksi itu mempertahankan putarannya dengan medan stator sendiri.

**Arahan visual**



### 06. VONIS/JAWABAN — Magnet berputar menyeret baling. — Motor induksi

**Narasi VO**

Stator menciptakan medan berputar yang menginduksi dan menyeret rotor kipas.
Tanpa sikat dan kontak, baling-baling memotong udara ruangan sejuk.

**Arahan visual**



### 07. SESUDAHNYA — Angin sejuk dari magnet tak terlihat. — Tropis malam

**Narasi VO**

Kipas listrik adalah medan magnet berputar yang menyeret bilah-bilahnya.
Kapasitor mungilnya memberi hidup setiap kali sakelar dinyalakan.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Induction motor (ensiklopedia)
  https://en.wikipedia.org/wiki/Induction_motor
- **Wikipedia EN** — Electric fan (ensiklopedia)
  https://en.wikipedia.org/wiki/Electric_fan
- **Britannica** — Fan motor capacitor — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±85 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±15 dtk — BAB · STATOR MEMBUAT MEDAN PUTAR — Magnet tak terlihat.
- ±16 dtk — BAB · ROTOR DISERET MEDAN — Kejar tanpa kontak.
- ±17 dtk — BAB · BALING MEMOTONG UDARA — Angin lahir.
- ±16 dtk — BAB · KAPASITOR MEMBANTU MULAI — Dorongan putaran pertama.
- ±8 dtk — VONIS/JAWABAN — Magnet berputar menyeret baling.
- ±7 dtk — SESUDAHNYA — Angin sejuk dari magnet tak terlihat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Kipas berputar oleh magnet tak terlihat. / Medan magnet motor induksi menyeret baling-baling menggerakkan udara kamarmu.

**BAB · STATOR MEMBUAT MEDAN PUTAR — Magnet tak terlihat.**

Kumparan stator kipas dialiri arus bolak-balik yang arah magnetnya berubah terus-menerus sangat cepat. //
Perubahan itu menciptakan medan magnet yang tampak berputar mengelilingi pusat motor kipas. //
Medan berputar tak terlihat inilah mesin penggerak utama seluruh kipas angin listrik.

**BAB · ROTOR DISERET MEDAN — Kejar tanpa kontak.**

Medan magnet berputar stator menginduksi arus listrik di dalam batang-batang rotor aluminiumnya. //
Arus induksi itu menciptakan medan sendiri yang diseret medan stator agar ikut berputar mengejarnya. //
Rotor berputar tanpa sikat dan tanpa kontak listrik langsung sama sekali dengan statornya.

**BAB · BALING MEMOTONG UDARA — Angin lahir.**

Poros rotor yang berputar menggerakkan baling-baling plastik besar di depan motor kipas angin tersebut. //
Bilah baling yang miring memotong udara dan mendorongnya maju sebagai angin sejuk ke ruangan. //
Segera setelah inti motor berputar, penghuni ruangan merasakan angin dari bilah-bilah itu.

**BAB · KAPASITOR MEMBANTU MULAI — Dorongan putaran pertama.**

Motor fase tunggal tidak dapat mulai berputar sendiri dari diam tanpa bantuan fase tambahan. //
Kapasitor start memberi beda fase awal yang menciptakan medan putar permulaan untuk rotornya. //
Sekali berputar, motor induksi itu mempertahankan putarannya dengan medan stator sendiri.

**VONIS/JAWABAN — Magnet berputar menyeret baling.**

Stator menciptakan medan berputar yang menginduksi dan menyeret rotor kipas. //
Tanpa sikat dan kontak, baling-baling memotong udara ruangan sejuk.

**SESUDAHNYA — Angin sejuk dari magnet tak terlihat.**

Kipas listrik adalah medan magnet berputar yang menyeret bilah-bilahnya. //
Kapasitor mungilnya memberi hidup setiap kali sakelar dinyalakan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Motor induksi kipas
- Rotor kipas angin
- Ruang tidur tropis
- Kapasitor start kipas
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
