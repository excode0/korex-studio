# Compiler — Penerjemah dari Bahasamu ke Bahasa Mesin

Compiler menerjemahkan kode sumber bahasa tingkat tinggi menjadi kode objek/mesin melalui tahap leksikal dan sintaksis, pembentukan pohon abstrak/intermediate representation, optimasi, dan penautan. FORTRAN membawa compiler praktis pertama ke penggunaan luas pada akhir 1950-an (IBM, 1957). Berbeda dengan interpreter yang menjalankan baris per baris saat runtime, compiler menghasilkan berkas executable yang dijalankan CPU langsung.

Hook: CPU tidak paham Python atau Java. Ia hanya paham instruksi mesin dalam angka biner. Compilerlah penerjemahnya: ia membaca kode manusia, memahami struktur kalimatnya, mengoptimalkannya, lalu menulisnya ulang sebagai instruksi mesin yang siap dijalankan prosesor.

Status: Compiler FORTRAN IBM 1957 umumnya disebut compiler bahasa tingkat tinggi praktis pertama yang sukses komersial.

Peringatan konten: Konten edukasi pemrograman. Compiler dijelaskan sebagai penerjemah kode sumber yang standar.

### 02. BAB · CPU TIDAK PAHAM BAHASAMU — Angka biner untuk sakelar. — Bahasa mesin saja

**Narasi VO**

Prosesor hanya menjalankan instruksi dalam kode mesin biner.
Kode Python atau C adalah bahasa manusia yang jauh lebih tinggi tingkatannya.
Di tengahnya berdiri compiler sebagai penerjemah resmi.

**Arahan visual**



### 03. BAB · DARI KALIMAT KE POHON — Makna sebelum mesin. — Parsing dan IR

**Narasi VO**

Compiler mengurai teks sumber menjadi token dan pohon sintaks yang bermakna.
Pohon abstrak itu diubah menjadi intermediate representation yang netral.
Baru dari bentuk netral inilah instruksi mesin yang optimal ditulis.

**Arahan visual**



### 04. BAB · 1957 FORTRAN MENYALA — Bahasa tingkat tinggi lahir. — Compiler praktis pertama

**Narasi VO**

Tim IBM merilis compiler FORTRAN pada 1957 yang sukses komersial luas.
Untuk pertama kalinya ilmuwan menulis rumus dalam bahasa dekat manusia.
Era bahasa pemrograman modern resmi dimulai dari situ.

**Arahan visual**



### 05. BAB · DITERJEMAHKAN ATAU DITAFSIRKAN — Dua strategi penerjemahan. — Compile vs interpret

**Narasi VO**

Compiler menerjemahkan seluruh program sebelum dijalankan menjadi executable.
Interpreter menjalankan dan menerjemahkan baris demi baris saat runtime.
Sebagian bahasa modern mencampur keduanya lewat JIT.

**Arahan visual**



### 06. VONIS/JAWABAN — Penerjemah resmi antara dua bahasa. — Pemrograman

**Narasi VO**

Compiler mengurai sumbermu, mengoptimalkannya, dan menulis instruksi mesin sekaligus.
Setiap aplikasi yang dibuka adalah hasil terjemahan senyap itu.

**Arahan visual**



### 07. SESUDAHNYA — JIT mencampur keduanya. — Runtime Modern

**Narasi VO**

Kompilasi just-in-time menerjemahkan saat program berjalan dengan optimasi runtime.
Batas compile vs interpret kini adalah spektrum, bukan tembok.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Compiler (ensiklopedia)
  https://en.wikipedia.org/wiki/Compiler
- **IBM** — FORTRAN — IBM History (resmi)
  https://www.ibm.com/
- **Britannica** — Compiler construction — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±73 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±14 dtk — PROLOG — Hook
- ±11 dtk — BAB · CPU TIDAK PAHAM BAHASAMU — Angka biner untuk sakelar.
- ±12 dtk — BAB · DARI KALIMAT KE POHON — Makna sebelum mesin.
- ±12 dtk — BAB · 1957 FORTRAN MENYALA — Bahasa tingkat tinggi lahir.
- ±10 dtk — BAB · DITERJEMAHKAN ATAU DITAFSIRKAN — Dua strategi penerjemahan.
- ±7 dtk — VONIS/JAWABAN — Penerjemah resmi antara dua bahasa.
- ±7 dtk — SESUDAHNYA — JIT mencampur keduanya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

CPU tidak paham Python atau Java. / Ia hanya paham instruksi mesin dalam angka biner. / Compilerlah penerjemahnya: ia membaca kode manusia, memahami struktur kalimatnya, mengoptimalkannya, lalu menulisnya ulang sebagai instruksi mesin yang siap dijalankan prosesor.

**BAB · CPU TIDAK PAHAM BAHASAMU — Angka biner untuk sakelar.**

Prosesor hanya menjalankan instruksi dalam kode mesin biner. //
Kode Python atau C adalah bahasa manusia yang jauh lebih tinggi tingkatannya. //
Di tengahnya berdiri compiler sebagai penerjemah resmi.

**BAB · DARI KALIMAT KE POHON — Makna sebelum mesin.**

Compiler mengurai teks sumber menjadi token dan pohon sintaks yang bermakna. //
Pohon abstrak itu diubah menjadi intermediate representation yang netral. //
Baru dari bentuk netral inilah instruksi mesin yang optimal ditulis.

**BAB · 1957 FORTRAN MENYALA — Bahasa tingkat tinggi lahir.**

Tim IBM merilis compiler FORTRAN pada 1957 yang sukses komersial luas. //
Untuk pertama kalinya ilmuwan menulis rumus dalam bahasa dekat manusia. //
Era bahasa pemrograman modern resmi dimulai dari situ.

**BAB · DITERJEMAHKAN ATAU DITAFSIRKAN — Dua strategi penerjemahan.**

Compiler menerjemahkan seluruh program sebelum dijalankan menjadi executable. //
Interpreter menjalankan dan menerjemahkan baris demi baris saat runtime. //
Sebagian bahasa modern mencampur keduanya lewat JIT.

**VONIS/JAWABAN — Penerjemah resmi antara dua bahasa.**

Compiler mengurai sumbermu, mengoptimalkannya, dan menulis instruksi mesin sekaligus. //
Setiap aplikasi yang dibuka adalah hasil terjemahan senyap itu.

**SESUDAHNYA — JIT mencampur keduanya.**

Kompilasi just-in-time menerjemahkan saat program berjalan dengan optimasi runtime. //
Batas compile vs interpret kini adalah spektrum, bukan tembok.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Compiler FORTRAN IBM
- Intermediate representation
- Bahasa pemrograman
- Executable hasil kompilasi
- CPU
- IBM
- JIT
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
