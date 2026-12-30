# Ransomware — Bandit yang Mengunci Datamu Sendiri

Ransomware adalah malware yang mengenkripsi file korban dan menuntut pembayaran tebusan (umumnya kripto) dengan janji kunci dekripsinya. Serangan sering masuk lewat phishing, kredensial curian, atau kerentanan yang belum ditambal, lalu menyebar ke sistem lain sebelum enkripsi massal. Pertahanan yang lazim dirujuk adalah cadangan data offline yang teruji, patching, autentikasi multifaktor, dan segmentasi jaringan.

Hook: Ransomware tidak mencuri laptopmu. Ia mengenkripsi isi laptopmu dengan kunci yang hanya dimiliki penyerang, lalu menuntut tebusan untuk membuka kembali. Korbannya bukan barangnya yang hilang — melainkan aksesnya sendiri, disandera oleh matematika.

Status: Pembayaran tebusan tidak menjamin pemulihan dan dapat melanggar hukum di beberapa yurisdiksi; saran pertahanan bersifat umum dari lembaga keamanan siber.

Peringatan konten: Konten edukasi keamanan defensif. Ransomware dijelaskan sebagai ancaman dan pencegahannya, bukan panduan melakukan serangan.

### 02. BAB · MASUK LEWAT PINTU BIASA — Biasanya bukan sihir. — Phishing dan kredensial

**Narasi VO**

Serangan sering bermula dari lampiran phishing atau kredensial yang dicuri.
Penyerang lalu bergerak pelan di dalam jaringan mencuri sebelum mengenkripsi.
Enkripsi massal adalah babak terakhir, bukan yang pertama.

**Arahan visual**

 Foto nyata: TOKOH · CADANGAN OFFLINE (screenshot of Motormille2).

### 03. BAB · FILE DISANDERA MATEMATIKA — Tanpa kunci, data angka acak. — Kunci hanya di penyerang

**Narasi VO**

Ransomware mengenkripsi file dengan kunci acak per korban.
Kunci dekripsinya hanya dimiliki penyerang yang menuntut tebusan.
Bagi pemilik data, file sah menjadi blok-blok tak terbaca.

**Arahan visual**

 Foto nyata: ARSIP · JARINGAN PERUSAHAAN DAN RUMAH SAKIT (screenshot of Motormille2).

### 04. BAB · TEBUSAN BUKAN JAMINAN — Risiko berlapis. — Bayar pun belum pulih

**Narasi VO**

Tidak ada jaminan penyerang benar-benar membuka data setelah dibayar.
Otoritas keamanan umumnya tidak menganjurkan membayar tebusan.
Ia dapat mendanai serangan berikutnya atas korban yang sama.

**Arahan visual**

 Foto nyata: ARSIP · CATATAN TEBUSAN (screenshot of Motormille2).

### 05. BAB · JALAN PULANG NYATA — Pertahanan yang bekerja. — Cadangan offline teruji

**Narasi VO**

Cadangan yang terpisah dari jaringan dan rutin diuji adalah jalan pulih utama.
Patching, MFA, dan segmentasi mempersulit masuk dan menyebar.
Pencegahan membosankan mengalahkan tebusan dramatis.

**Arahan visual**

 Foto nyata: TOKOH · RANSOMWARE (screenshot of Motormille2).

### 06. VONIS/JAWABAN — Disandera oleh kunci sendiri. — Keamanan Siber

**Narasi VO**

Ransomware mengenkripsi aksesmu dan menjual kuncinya kembali — tanpa jaminan.
Cadangan offline dan tambal-menetambal adalah pertahanan yang sebenarnya.

**Arahan visual**



### 07. SESUDAHNYA — Menjadi industri kejahatan. — Keamanan Modern

**Narasi VO**

Ransomware kini dioperasikan sebagai layanan dengan afiliasi dan negosiator.
Bandit digital itu punya rantai pasok sendiri.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Ransomware (ensiklopedia)
  https://en.wikipedia.org/wiki/Ransomware
- **CISA (AS)** — StopRansomware Guide — CISA (resmi)
  https://www.cisa.gov/stopransomware
- **Britannica** — Ransomware — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±69 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±13 dtk — PROLOG — Hook
- ±12 dtk — BAB · MASUK LEWAT PINTU BIASA — Biasanya bukan sihir.
- ±10 dtk — BAB · FILE DISANDERA MATEMATIKA — Tanpa kunci, data angka acak.
- ±10 dtk — BAB · TEBUSAN BUKAN JAMINAN — Risiko berlapis.
- ±10 dtk — BAB · JALAN PULANG NYATA — Pertahanan yang bekerja.
- ±7 dtk — VONIS/JAWABAN — Disandera oleh kunci sendiri.
- ±7 dtk — SESUDAHNYA — Menjadi industri kejahatan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Ransomware tidak mencuri laptopmu. / Ia mengenkripsi isi laptopmu dengan kunci yang hanya dimiliki penyerang, lalu menuntut tebusan untuk membuka kembali. / Korbannya bukan barangnya yang hilang — melainkan aksesnya sendiri, disandera oleh matematika.

**BAB · MASUK LEWAT PINTU BIASA — Biasanya bukan sihir.**

Serangan sering bermula dari lampiran phishing atau kredensial yang dicuri. //
Penyerang lalu bergerak pelan di dalam jaringan mencuri sebelum mengenkripsi. //
Enkripsi massal adalah babak terakhir, bukan yang pertama.

**BAB · FILE DISANDERA MATEMATIKA — Tanpa kunci, data angka acak.**

Ransomware mengenkripsi file dengan kunci acak per korban. //
Kunci dekripsinya hanya dimiliki penyerang yang menuntut tebusan. //
Bagi pemilik data, file sah menjadi blok-blok tak terbaca.

**BAB · TEBUSAN BUKAN JAMINAN — Risiko berlapis.**

Tidak ada jaminan penyerang benar-benar membuka data setelah dibayar. //
Otoritas keamanan umumnya tidak menganjurkan membayar tebusan. //
Ia dapat mendanai serangan berikutnya atas korban yang sama.

**BAB · JALAN PULANG NYATA — Pertahanan yang bekerja.**

Cadangan yang terpisah dari jaringan dan rutin diuji adalah jalan pulih utama. //
Patching, MFA, dan segmentasi mempersulit masuk dan menyebar. //
Pencegahan membosankan mengalahkan tebusan dramatis.

**VONIS/JAWABAN — Disandera oleh kunci sendiri.**

Ransomware mengenkripsi aksesmu dan menjual kuncinya kembali — tanpa jaminan. //
Cadangan offline dan tambal-menetambal adalah pertahanan yang sebenarnya.

**SESUDAHNYA — Menjadi industri kejahatan.**

Ransomware kini dioperasikan sebagai layanan dengan afiliasi dan negosiator. //
Bandit digital itu punya rantai pasok sendiri.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Ransomware
- Cadangan offline
- Jaringan perusahaan dan rumah sakit
- Catatan tebusan
- MFA
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
