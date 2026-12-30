# ARM vs x86 — Dua Filosofi Otak Komputer

ARM adalah keluarga arsitektur prosesor berlisensi (dari Acorn RISC Machine 1985) berbasis reduced instruction set computer (RISC): instruksi sederhana, pipeline efisien, dan hemat daya — dominan di ponsel dan perangkat tertanam. x86 (Intel/AMD, dari 8086 pada 1978) adalah kompleks instruction set computer (CISC) dengan instruksi variabel dan kompatibilitas mundur panjang yang mendominasi PC dan server. Batasnya kini kabur karena ARM masuk laptop/server dan x86 modern mengurai instruksi kompleks secara internal.

Hook: Ponselmu hampir pasti memakai ARM, laptop kantormu hampir pasti x86. Bukan soal siapa lebih cepat hari ini — ini dua filosofi: ARM lahir sebagai RISC yang sederhana dan hemat daya untuk perangkat kecil, x86 lahir sebagai CISC warisan PC dengan instruksi kompleks dan kompatibilitas raksasa.

Status: Karakterisasi RISC vs CISC adalah kerangka historis yangmapan; implementasi modern keduanya jauh lebih kompleks dari label awalnya.

Peringatan konten: Konten edukasi arsitektur prosesor. ARM vs x86 dijelaskan sebagai dua pendekatan desain yang kini saling meminjam.

### 02. BAB · SEDERHANA DAN HEMAT — Instruksi kecil, daya kecil. — ARM RISC 1985

**Narasi VO**

ARM lahir di Acorn Computers Inggris pada 1985 sebagai prosesor RISC.
Instruksinya sederhana dan seragam sehingga chipnya hemat daya dan murah dibuat.
Itulah DNA yang sempurna untuk ponsel bertenaga baterai kecil.

**Arahan visual**

 Foto nyata: ARSIP · INSTRUKSI SEDERHANA VS KOMPLEKS (Konstantin Lanzet (with permission)).

### 03. BAB · KOMPLEKS DAN BERSEJARAH — Kompatibilitas sebagai mahkota. — x86 CISC 1978

**Narasi VO**

Keluarga x86 bermula dari Intel 8086 pada 1978.
Instruksinya kompleks dan panjang, tetapi program lama tetap berjalan sampai hari ini.
Kompatibilitas mundur itulah bentengnya di PC dan server.

**Arahan visual**

 Foto nyata: ARSIP · INSTRUKSI SEDERHANA VS KOMPLEKS (Konstantin Lanzet (with permission)).

### 04. BAB · Ponsel MEMILIH ARM — Baterai adalah segalanya. — Efisiensi menang

**Narasi VO**

Ponsel tidak punya ruang untuk daya x86 klasik.
ARM menang telak karena efisiensinya per watt.
Praktis seluruh ponsel dan tablet dunia kini berbasis ARM.

**Arahan visual**

 Foto nyata: ARSIP · INSTRUKSI SEDERHANA VS KOMPLEKS (Konstantin Lanzet (with permission)).

### 05. BAB · BATAS MENGABUR KINI — Label lama, isi baru. — Saling meminjam

**Narasi VO**

ARM kini masuk laptop dan server kelas atas dengan performa besar.
x86 modern mengurai instruksi kompleksnya menjadi operasi sederhana secara internal.
Perang lama itu kini lebih soal ekosistem daripada instruksi.

**Arahan visual**

 Foto nyata: ARSIP · INSTRUKSI SEDERHANA VS KOMPLEKS (Konstantin Lanzet (with permission)).

### 06. VONIS/JAWABAN — Dua jalan menuju otak yang sama fungsinya. — Arsitektur Prosesor

**Narasi VO**

ARM menang di hemat daya dan ponsel; x86 menang di warisan kompatibilitas PC.
Hari ini batasnya adalah ekosistem, bukan sekadar instruksi.

**Arahan visual**



### 07. SESUDAHNYA — Apple Silicon bukti pergeseran. — Prosesor Modern

**Narasi VO**

Chip Apple berbasis ARM sejak 2020 menunjukkan ARM dapat menanggung laptop kelas atas.
Perbatasan 1985–1978 itu kini benar-benar kabur.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — ARM architecture family (ensiklopedia)
  https://en.wikipedia.org/wiki/ARM_architecture_family
- **Wikipedia EN** — X86 (ensiklopedia)
  https://en.wikipedia.org/wiki/X86
- **Wikipedia EN** — Reduced instruction set computer (ensiklopedia)
  https://en.wikipedia.org/wiki/Reduced_instruction_set_computer


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±19 dtk — PROLOG — Hook
- ±13 dtk — BAB · SEDERHANA DAN HEMAT — Instruksi kecil, daya kecil.
- ±12 dtk — BAB · KOMPLEKS DAN BERSEJARAH — Kompatibilitas sebagai mahkota.
- ±10 dtk — BAB · Ponsel MEMILIH ARM — Baterai adalah segalanya.
- ±12 dtk — BAB · BATAS MENGABUR KINI — Label lama, isi baru.
- ±9 dtk — VONIS/JAWABAN — Dua jalan menuju otak yang sama fungsinya.
- ±8 dtk — SESUDAHNYA — Apple Silicon bukti pergeseran.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Ponselmu hampir pasti memakai ARM, laptop kantormu hampir pasti x86. / Bukan soal siapa lebih cepat hari ini — ini dua filosofi: ARM lahir sebagai RISC yang sederhana dan hemat daya untuk perangkat kecil, x86 lahir sebagai CISC warisan PC dengan instruksi kompleks dan kompatibilitas raksasa.

**BAB · SEDERHANA DAN HEMAT — Instruksi kecil, daya kecil.**

ARM lahir di Acorn Computers Inggris pada 1985 sebagai prosesor RISC. //
Instruksinya sederhana dan seragam sehingga chipnya hemat daya dan murah dibuat. //
Itulah DNA yang sempurna untuk ponsel bertenaga baterai kecil.

**BAB · KOMPLEKS DAN BERSEJARAH — Kompatibilitas sebagai mahkota.**

Keluarga x86 bermula dari Intel 8086 pada 1978. //
Instruksinya kompleks dan panjang, tetapi program lama tetap berjalan sampai hari ini. //
Kompatibilitas mundur itulah bentengnya di PC dan server.

**BAB · Ponsel MEMILIH ARM — Baterai adalah segalanya.**

Ponsel tidak punya ruang untuk daya x86 klasik. //
ARM menang telak karena efisiensinya per watt. //
Praktis seluruh ponsel dan tablet dunia kini berbasis ARM.

**BAB · BATAS MENGABUR KINI — Label lama, isi baru.**

ARM kini masuk laptop dan server kelas atas dengan performa besar. //
x86 modern mengurai instruksi kompleksnya menjadi operasi sederhana secara internal. //
Perang lama itu kini lebih soal ekosistem daripada instruksi.

**VONIS/JAWABAN — Dua jalan menuju otak yang sama fungsinya.**

ARM menang di hemat daya dan ponsel; x86 menang di warisan kompatibilitas PC. //
Hari ini batasnya adalah ekosistem, bukan sekadar instruksi.

**SESUDAHNYA — Apple Silicon bukti pergeseran.**

Chip Apple berbasis ARM sejak 2020 menunjukkan ARM dapat menanggung laptop kelas atas. //
Perbatasan 1985–1978 itu kini benar-benar kabur.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- ARM (RISC)
- x86 (CISC)
- Ponsel dan PC
- Instruksi sederhana vs kompleks
- ARM
- CISC
- DNA
- PC
- RISC
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
