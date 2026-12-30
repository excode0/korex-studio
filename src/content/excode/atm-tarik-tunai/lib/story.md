# ATM Tarik Tunai — Uang yang Dikeluarkan Mesin

Saat kartu dimasukkan dan PIN benar, ATM menghubungi bank penerbit untuk memeriksa saldo dan memvalidasi transaksi secara real time. Bila disetujui, perintah dikirim ke dispenser internal yang memilih dan menghitung jumlah lembaran uang yang diminta dari kaset-kaset denominasinya, menumpuknya, lalu mendorongnya keluar melalui slot shutter di depan mesin untuk diambil pengguna dalam jendela waktu singkat sebelum ditarik kembali otomatis demi keamanan.

Hook: Mesin mengeluarkan uangmu. ATM memverifikasi PIN dan saldo lalu dispensernya menyerahkan rupiah melalui slot depannya.

Status: Penjelasan proses ATM umum; batas tarik dan biaya mengikuti kebijakan bank penerbit masing-masing.

Peringatan konten: Pembahasan perbankan umum; selalu tutupi PIN saat bertransaksi dan waspada skimming di mesin yang mencurigakan.

### 02. BAB · KARTU DAN PIN DIVERIFIKASI — Saldo diperiksa. — Jaringan bank penerbit

**Narasi VO**

Kartu dimasukkan dan PIN dimasukkan pengguna untuk memulai setiap transaksi tarik tunai di mesin ATM.
Mesin menghubungi bank penerbit kartu secara jaringan real time memeriksa saldo dan keabsahan PIN itu.
Tanpa persetujuan bank penerbit, dispenser uang di dalam mesin tidak akan pernah diperintahkan bergerak.

**Arahan visual**



### 03. BAB · DISPENSER MEMILIH LEMBARAN — Hitung pecahan tepat. — Kaset denominasi

**Narasi VO**

Dispenser internal memilih lembaran-lembaran uang dari kaset denominasinya sesuai jumlah yang diminta pengguna.
Lembaran terpilih itu dihitung, ditumpuk, dan diperiksa sensornya sebelum dikeluarkan ke slot depan mesin.
Mekanisme mekanis presisi inilah yang menyerahkan uang tunai yang tepat jumlahnya ke tangan pengguna.

**Arahan visual**



### 04. BAB · SLOT DIBUKA SESAAT — Ambil segera uangnya. — Jendela pengambilan

**Narasi VO**

Slot shutter depan terbuka dan tumpukan uang didorong keluar untuk diambil pengguna dengan cepat.
Bila uang tidak diambil dalam jendela waktu singkat, mesin menariknya kembali secara otomatis demi keamanan.
Jendela pengambilan singkat itulah pengaman agar uang tak tertinggal terbuka untuk orang berikutnya.

**Arahan visual**



### 05. BAB · CATATAN TRANSAKSI TERCETAK — Bukti di tangan. — Jejak saldo berkurang

**Narasi VO**

Transaksi yang berhasil mengurangi saldo rekening pengguna pada bank penerbitnya secara real time tercatat.
Struk atau layar konfirmasi menjadi bukti jumlah yang berhasil ditarik dari mesin ATM tersebut.
Seluruh proses mekanis dan jaringan itu selesai dalam hitungan menit di depan pengguna.

**Arahan visual**



### 06. VONIS/JAWABAN — PIN membuka, dispenser menyerahkan. — Perbankan ritel

**Narasi VO**

Verifikasi jaringan real time mendahului pilihan lembaran dispenser internal.
Uang keluar slot hanya dalam jendela pengambilan singkat yang aman.

**Arahan visual**



### 07. SESUDAHNYA — Uang kertas berjalan atas perintah jaringan. — Anjungan publik

**Narasi VO**

Kaset denominasi dan dispenser mengubah persetujuan bank menjadi rupiah fisik.
Slot singkatnya menjaga tunai dari tangan yang salah berikutnya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Automated teller machine (ensiklopedia)
  https://en.wikipedia.org/wiki/Automated_teller_machine
- **Wikipedia EN** — Personal identification number (ensiklopedia)
  https://en.wikipedia.org/wiki/Personal_identification_number
- **ATMmarketplace** — ATM operations — industry overview (resmi)
  https://www.atmmarketplace.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±91 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±18 dtk — BAB · KARTU DAN PIN DIVERIFIKASI — Saldo diperiksa.
- ±17 dtk — BAB · DISPENSER MEMILIH LEMBARAN — Hitung pecahan tepat.
- ±17 dtk — BAB · SLOT DIBUKA SESAAT — Ambil segera uangnya.
- ±17 dtk — BAB · CATATAN TRANSAKSI TERCETAK — Bukti di tangan.
- ±8 dtk — VONIS/JAWABAN — PIN membuka, dispenser menyerahkan.
- ±8 dtk — SESUDAHNYA — Uang kertas berjalan atas perintah jaringan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Mesin mengeluarkan uangmu. / ATM memverifikasi PIN dan saldo lalu dispensernya menyerahkan rupiah melalui slot depannya.

**BAB · KARTU DAN PIN DIVERIFIKASI — Saldo diperiksa.**

Kartu dimasukkan dan PIN dimasukkan pengguna untuk memulai setiap transaksi tarik tunai di mesin ATM. //
Mesin menghubungi bank penerbit kartu secara jaringan real time memeriksa saldo dan keabsahan PIN itu. //
Tanpa persetujuan bank penerbit, dispenser uang di dalam mesin tidak akan pernah diperintahkan bergerak.

**BAB · DISPENSER MEMILIH LEMBARAN — Hitung pecahan tepat.**

Dispenser internal memilih lembaran-lembaran uang dari kaset denominasinya sesuai jumlah yang diminta pengguna. //
Lembaran terpilih itu dihitung, ditumpuk, dan diperiksa sensornya sebelum dikeluarkan ke slot depan mesin. //
Mekanisme mekanis presisi inilah yang menyerahkan uang tunai yang tepat jumlahnya ke tangan pengguna.

**BAB · SLOT DIBUKA SESAAT — Ambil segera uangnya.**

Slot shutter depan terbuka dan tumpukan uang didorong keluar untuk diambil pengguna dengan cepat. //
Bila uang tidak diambil dalam jendela waktu singkat, mesin menariknya kembali secara otomatis demi keamanan. //
Jendela pengambilan singkat itulah pengaman agar uang tak tertinggal terbuka untuk orang berikutnya.

**BAB · CATATAN TRANSAKSI TERCETAK — Bukti di tangan.**

Transaksi yang berhasil mengurangi saldo rekening pengguna pada bank penerbitnya secara real time tercatat. //
Struk atau layar konfirmasi menjadi bukti jumlah yang berhasil ditarik dari mesin ATM tersebut. //
Seluruh proses mekanis dan jaringan itu selesai dalam hitungan menit di depan pengguna.

**VONIS/JAWABAN — PIN membuka, dispenser menyerahkan.**

Verifikasi jaringan real time mendahului pilihan lembaran dispenser internal. //
Uang keluar slot hanya dalam jendela pengambilan singkat yang aman.

**SESUDAHNYA — Uang kertas berjalan atas perintah jaringan.**

Kaset denominasi dan dispenser mengubah persetujuan bank menjadi rupiah fisik. //
Slot singkatnya menjaga tunai dari tangan yang salah berikutnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Dispenser uang ATM
- PIN pengguna ATM
- Anjungan ATM publik
- Kaset denominasi ATM
- ATM
- PIN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
