# Remote TV Inframerah — Cahaya yang Berbicara Diam

Remote control televisi tidak mengirimkan suara atau radio biasa. Setiap tombol yang kau tekan diubah sirkuit remot menjadi pola denyutan cahaya inframerah berfrekuensi pembawa sekitar 38 kilohertz yang dipancarkan LED inframerah di ujungnya. Sensor khusus di bezel TV menangkap denyutan tak terlihat mata itu dan dekodernya menerjemahkan polanya kembali menjadi perintah seperti volume naik atau ganti kanal. Cahaya inframerah dipilih karena murah, terarah, dan tidak menembus dinding sehingga satu remote tidak mengendalikan TV tetangga sebelah rumahmu.

Hook: Remote berbicara dengan cahaya tak terlihat. Tombol remotemu mengirimkan kode sebagai pulsa inframerah ke sensor TV.

Status: Penjelasan inframerah 38kHz umum (protokol NEC dan sejenisnya); kode tiap merek bervariasi format pulsanya.

Peringatan konten: Pembahasan elektronik konsumen umum; remote pengganti universal mengikuti basis data kode masing-masing produsen.

### 02. BAB · TOMBOL JADI POLA CAHAYA — Kode dalam denyutan. — Sirkuit remote

**Narasi VO**

Setiap tombol yang kau tekan diubah sirkuit remote elektronik menjadi pola denyutan cahaya yang khas baginya.
Pola volume naik berbeda dari pola ganti kanal dan berbeda pula dari pola daya mati yang kau tekan.
Kode denyutan itulah seluruh bahasa yang dipahami televisi dari remot jarak jauh milikmu.

**Arahan visual**



### 03. BAB · 38 KILOHERTZ PEMBAWA — Tak terlihat mata. — Frekuensi inframerah

**Narasi VO**

Denyutan kode itu ditumpangkan pada pembawa cahaya inframerah berfrekuensi sekitar 38 kilohertz.
Frekuensi pembawa tinggi itulah yang membedakan sinyal remot dari cahaya ruangan biasa di sekelilingnya.
Sensor TV menyaring hanya denyutan 38 kilohertz itu dan mengabaikan cahaya inframerah lingkungan lain.

**Arahan visual**



### 04. BAB · HARUS ADA GARIS PANDANG — Dinding jadi penghalang. — Lurus tanpa tembus

**Narasi VO**

Cahaya inframerah remot hanya bekerja dalam garis lurus pandang langsung menuju sensor penerima televisi.
Ia tidak menembus dinding, pintu tertutup, atau bahkan remote yang tertutup bantal sofa sepenuhnya.
Keterbatasan garis pandang itulah harga murah dan keamanan dari teknologi cahaya tak terlihat ini.

**Arahan visual**



### 05. BAB · SATU REMOTE SATU TV — Tetangga aman. — Keamanan relatif

**Narasi VO**

Karena inframerah tidak menembus dinding apartemen, remot TV tetangga tidak akan mengendalikan TV milikmu.
Hanya garis pandang langsung di ruangan yang sama yang dapat menerima perintah remotmu dengan benar.
Sifat lokal itulah alasan sederhana teknologi cahaya lama ini bertahan puluhan tahun tanpa terganti.

**Arahan visual**



### 06. VONIS/JAWABAN — Cahaya tak terlihat adalah bahasanya. — Elektronik konsumen

**Narasi VO**

Denyutan inframerah 38 kilohertz membawa kode tombol remot ke sensor televisi.
Garis pandang lurus membatasi perintah hanya untuk TV di ruangan yang sama.

**Arahan visual**



### 07. SESUDAHNYA — Sofa adalah menara pemancar cahaya. — Ruang keluarga

**Narasi VO**

Setiap tekanan tombol adalah kilatan inframerah tak terlihat menuju televisimu.
TV memahami bahasa denyutan cahaya yang matamu tak pernah lihat itu.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Infrared remote control (ensiklopedia)
  https://en.wikipedia.org/wiki/Infrared_remote_control
- **Wikipedia EN** — Consumer infrared (ensiklopedia)
  https://en.wikipedia.org/wiki/Consumer_infrared
- **Renesas Electronics** — NEC infrared protocol — technical (resmi)
  https://www.renesas.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±97 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±19 dtk — BAB · TOMBOL JADI POLA CAHAYA — Kode dalam denyutan.
- ±17 dtk — BAB · 38 KILOHERTZ PEMBAWA — Tak terlihat mata.
- ±17 dtk — BAB · HARUS ADA GARIS PANDANG — Dinding jadi penghalang.
- ±18 dtk — BAB · SATU REMOTE SATU TV — Tetangga aman.
- ±10 dtk — VONIS/JAWABAN — Cahaya tak terlihat adalah bahasanya.
- ±9 dtk — SESUDAHNYA — Sofa adalah menara pemancar cahaya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Remote berbicara dengan cahaya tak terlihat. / Tombol remotemu mengirimkan kode sebagai pulsa inframerah ke sensor TV.

**BAB · TOMBOL JADI POLA CAHAYA — Kode dalam denyutan.**

Setiap tombol yang kau tekan diubah sirkuit remote elektronik menjadi pola denyutan cahaya yang khas baginya. //
Pola volume naik berbeda dari pola ganti kanal dan berbeda pula dari pola daya mati yang kau tekan. //
Kode denyutan itulah seluruh bahasa yang dipahami televisi dari remot jarak jauh milikmu.

**BAB · 38 KILOHERTZ PEMBAWA — Tak terlihat mata.**

Denyutan kode itu ditumpangkan pada pembawa cahaya inframerah berfrekuensi sekitar 38 kilohertz. //
Frekuensi pembawa tinggi itulah yang membedakan sinyal remot dari cahaya ruangan biasa di sekelilingnya. //
Sensor TV menyaring hanya denyutan 38 kilohertz itu dan mengabaikan cahaya inframerah lingkungan lain.

**BAB · HARUS ADA GARIS PANDANG — Dinding jadi penghalang.**

Cahaya inframerah remot hanya bekerja dalam garis lurus pandang langsung menuju sensor penerima televisi. //
Ia tidak menembus dinding, pintu tertutup, atau bahkan remote yang tertutup bantal sofa sepenuhnya. //
Keterbatasan garis pandang itulah harga murah dan keamanan dari teknologi cahaya tak terlihat ini.

**BAB · SATU REMOTE SATU TV — Tetangga aman.**

Karena inframerah tidak menembus dinding apartemen, remot TV tetangga tidak akan mengendalikan TV milikmu. //
Hanya garis pandang langsung di ruangan yang sama yang dapat menerima perintah remotmu dengan benar. //
Sifat lokal itulah alasan sederhana teknologi cahaya lama ini bertahan puluhan tahun tanpa terganti.

**VONIS/JAWABAN — Cahaya tak terlihat adalah bahasanya.**

Denyutan inframerah 38 kilohertz membawa kode tombol remot ke sensor televisi. //
Garis pandang lurus membatasi perintah hanya untuk TV di ruangan yang sama.

**SESUDAHNYA — Sofa adalah menara pemancar cahaya.**

Setiap tekanan tombol adalah kilatan inframerah tak terlihat menuju televisimu. //
TV memahami bahasa denyutan cahaya yang matamu tak pernah lihat itu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- LED inframerah remote
- Sensor penerima TV
- Ruang keluarga malam hari
- Pembawa 38 kilohertz inframerah
- TV
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
