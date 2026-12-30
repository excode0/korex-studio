# Penambangan Bitcoin — Lomba Pecahkan Teka-teki Hash

Penambangan Bitcoin adalah proses proof-of-work: penambang mengubah nilai nonce berulang kali sampai hash SHA-256 blok kandidat memenuhi target kesulitan jaringan (awalan nol yang dituntut). Blok pertama yang memenuhi syarat disiarkan dan ditambahkan ke rantai, penambangnya menerima imbalan blok dan biaya transaksi. Kesulitan disesuaikan ulang secara berkala (sekitar tiap 2.016 blok, kira-kira dua minggu) agar waktu blok rata-rata tetap sekitar sepuluh menit.

Hook: Penambang Bitcoin pada dasarnya berlomba menebak angka yang membuat hash bloknya berawalan banyak nol. Siapa yang berhasil duluan mengunggah blok baru, ia mendapat hadiah koin baru dan biaya transaksi. Lomba itu sengaja dibuat sulit — dan kesulitannya menyesuaikan otomatis tiap sekitar dua minggu.

Status: Mekanisme PoW dan penyesuaian kesulitan adalah protokol Bitcoin yangmapan; imbalan blok berkurang melalui halving berkala.

Peringatan konten: Konten edukasi protokol Bitcoin. Penambangan dijelaskan sebagai mekanisme konsensus, bukan rekomendasi investasi atau instruksi menambang.

### 02. BAB · LOMBA TEBAK ANGKA — Hash berawalan nol dicari. — Nonce berputar

**Narasi VO**

Setiap percobaan mengubah satu angka kecil bernama nonce dalam blok kandidat.
Hash SHA-256-nya dihitung ulang dari awal setiap kali.
Penambang mengulang jutaan sampai triliunan kali sampai menemukan awalan nol yang dituntut.

**Arahan visual**



### 03. BAB · PEMENANG DIBERIKAN KOIN — Lomba yang dibayar protokol. — Imbalan blok

**Narasi VO**

Blok pertama yang menemukan hash yang sah disiarkan ke jaringan.
Jaringan memvalidasi dan menerimanya sebagai blok berikutnya.
Penambang pemenang menerima imbalan blok baru plus biaya transaksi di blok itu.

**Arahan visual**



### 04. BAB · SULITNYA MENYESUAIKAN DIRI — Rata-rata tetap sepuluh menit. — Tiap ±2.016 blok

**Narasi VO**

Jika penambang bertambah cepat, kesulitan naik otomatis pada penyesuaian berikutnya.
Jika melambat, kesulitan turun agar blok tetap sekitar sepuluh menit.
Termometer jaringan itu menjaga ritme apapun jumlah pesertanya.

**Arahan visual**



### 05. BAB · HADIAH BERKURANG — Pasokan yang mengecil terjadwal. — Halving berkala

**Narasi VO**

Imbalan blok Bitcoin dipotong dua melalui peristiwa halving tiap 210.000 blok.
Pasokan akhirnya mendekati batas 21 juta koin yang ditetapkan protokol.
Penambangan adalah penerbitan terkendali, bukan pencetakan bebas.

**Arahan visual**



### 06. VONIS/JAWABAN — Lomba hash yang menjaga ritme. — Proof-of-Work

**Narasi VO**

Penambang berlomba menemukan hash berawalan nol dan pemenangnya menerbitkan blok berikutnya.
Kesulitan otomatis menjaga ritme sepuluh menit selamanya.

**Arahan visual**



### 07. SESUDAHNYA — Konsumsi energi menjadi debat. — Kebijakan Energi

**Narasi VO**

Kebutuhan energi penambangan PoW menjadi topik kebijakan publik yang hidup.
Lomba hash itu kini juga lomba legitimasi di mata dunia.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Bitcoin mining (ensiklopedia)
  https://en.wikipedia.org/wiki/Bitcoin_mining
- **Wikipedia EN** — Bitcoin — Wikipedia (ensiklopedia)
  https://en.wikipedia.org/wiki/Bitcoin
- **Bitcoin.org** — Bitcoin white paper (resmi)
  https://bitcoin.org/bitcoin.pdf


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±82 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±18 dtk — PROLOG — Hook
- ±13 dtk — BAB · LOMBA TEBAK ANGKA — Hash berawalan nol dicari.
- ±12 dtk — BAB · PEMENANG DIBERIKAN KOIN — Lomba yang dibayar protokol.
- ±12 dtk — BAB · SULITNYA MENYESUAIKAN DIRI — Rata-rata tetap sepuluh menit.
- ±12 dtk — BAB · HADIAH BERKURANG — Pasokan yang mengecil terjadwal.
- ±7 dtk — VONIS/JAWABAN — Lomba hash yang menjaga ritme.
- ±8 dtk — SESUDAHNYA — Konsumsi energi menjadi debat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Penambang Bitcoin pada dasarnya berlomba menebak angka yang membuat hash bloknya berawalan banyak nol. / Siapa yang berhasil duluan mengunggah blok baru, ia mendapat hadiah koin baru dan biaya transaksi. / Lomba itu sengaja dibuat sulit — dan kesulitannya menyesuaikan otomatis tiap sekitar dua minggu.

**BAB · LOMBA TEBAK ANGKA — Hash berawalan nol dicari.**

Setiap percobaan mengubah satu angka kecil bernama nonce dalam blok kandidat. //
Hash SHA-256-nya dihitung ulang dari awal setiap kali. //
Penambang mengulang jutaan sampai triliunan kali sampai menemukan awalan nol yang dituntut.

**BAB · PEMENANG DIBERIKAN KOIN — Lomba yang dibayar protokol.**

Blok pertama yang menemukan hash yang sah disiarkan ke jaringan. //
Jaringan memvalidasi dan menerimanya sebagai blok berikutnya. //
Penambang pemenang menerima imbalan blok baru plus biaya transaksi di blok itu.

**BAB · SULITNYA MENYESUAIKAN DIRI — Rata-rata tetap sepuluh menit.**

Jika penambang bertambah cepat, kesulitan naik otomatis pada penyesuaian berikutnya. //
Jika melambat, kesulitan turun agar blok tetap sekitar sepuluh menit. //
Termometer jaringan itu menjaga ritme apapun jumlah pesertanya.

**BAB · HADIAH BERKURANG — Pasokan yang mengecil terjadwal.**

Imbalan blok Bitcoin dipotong dua melalui peristiwa halving tiap 210.000 blok. //
Pasokan akhirnya mendekati batas 21 juta koin yang ditetapkan protokol. //
Penambangan adalah penerbitan terkendali, bukan pencetakan bebas.

**VONIS/JAWABAN — Lomba hash yang menjaga ritme.**

Penambang berlomba menemukan hash berawalan nol dan pemenangnya menerbitkan blok berikutnya. //
Kesulitan otomatis menjaga ritme sepuluh menit selamanya.

**SESUDAHNYA — Konsumsi energi menjadi debat.**

Kebutuhan energi penambangan PoW menjadi topik kebijakan publik yang hidup. //
Lomba hash itu kini juga lomba legitimasi di mata dunia.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Penambang PoW
- Penyesuaian kesulitan
- Jaringan Bitcoin global
- Hash berawalan nol
- SHA
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
