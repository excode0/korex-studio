# Rantai Sepeda Derailleur — Gir yang Berpindah Sendiri

Rantai sepeda tidak tetap pada satu gir. Di belakang, derailleur adalah lengan pegas bermekanisme yang mendorong rantai secara lateral dari satu sproket gir ke sproket lain yang ukurannya berbeda-beda pada kaset belakang sepeda penggunanya. Saat pengendara menanjak, derailleur memindahkan rantai ke gir belakang yang lebih besar sehingga kayuhan kaki menjadi lebih ringan untuk beban mendaki yang berat itu. Sebaliknya saat melaju datar, rantai dipindahkan ke gir kecil sehingga satu kayuhan menghasilkan jarak tempuh yang jauh lebih panjang per putaran pedal sepeda penggunanya.

Hook: Rantai berpindah gir dengan sendirinya. Derailleur memindahkan rantaimu antar gir menyesuaikan beban kayuhan kakimu menanjak.

Status: Penjelasan derailleur dan gir sepeda umum; jumlah kecepatan bervariasi kaset dan crankset sepeda modernnya.

Peringatan konten: Keselamatan bersepeda umum; rantai yang putus di jalan dapat disambung darurat sementara dengan alat multifungsi yang dibawa pengendara.

### 02. BAB · RANTAI TAK TETAP SATU GIR — Besar kecil bergantian. — Kaset belakang bertingkat

**Narasi VO**

Di roda belakang sepeda terpasang kaset sproket bertingkat yang gir-girnya berukuran dari kecil hingga besar berjajar rapat.
Rantai sepeda dapat dipindahkan melintasi semua gir belakang itu selama pengendara mengayuh di jalanan yang berubah-ubah.
Keragaman ukuran gir kaset itulah pilihan rasio kayuhan yang tersedia bagi pengendara sepeda di segala medan jalannya.

**Arahan visual**



### 03. BAB · LENGAN PEGAS MENDORONG RANTAI — Pindah satu gir demi gir. — Derailleur lateral

**Narasi VO**

Lengan derailleur belakang yang berpegas mendorong rantai secara lateral menyamping dari satu sproket gir ke sproket sebelahnya saat tuas shifter digerakkan.
Dorongan menyamping yang tepat waktu saat rantai bergerak itu memindahkan rantai mulus naik atau turun satu tingkat gir.
Perpindahan lateral satu tingkat demi tingkat itulah kerja mekanis derailleur setiap kali pengendara mengubah gir sepedanya.

**Arahan visual**



### 04. BAB · TANJAKAN BUTUH GIR BESAR — Rantai ke belakang besar. — Kayuhan jadi ringan

**Narasi VO**

Saat jalan menanjak pengendara memindahkan rantai ke gir belakang yang jauh lebih besar melalui derailleur sepedanya.
Gir belakang besar itu membuat satu putaran pedal kaki menghasilkan kayuhan yang jauh lebih ringan melawan gravitasi tanjakan curamnya.
Ringan melawan tanjakan itulah gunanya perpindahan rantai ke gir besar pada kaset belakang sepeda penggunanya.

**Arahan visual**



### 05. BAB · DATAR BUTUH GIR KECIL — Satu putaran jauh melaju. — Jarak per kayuhan panjang

**Narasi VO**

Di jalan datar pengendara memindahkan rantai kembali ke gir belakang yang kecil melalui derailleur sepedanya yang sama.
Gir kecil itu membuat satu putaran pedal kaki menghasilkan jarak tempuh roda yang jauh lebih panjang melaju cepat di dataran.
Panjang jarak per kayuhan itulah lawan dari ringan menanjak dalam seluruh sistem gir sepeda modern penggunanya.

**Arahan visual**



### 06. VONIS/JAWABAN — Satu rantai, banyak rasio kayuhan. — Teknik sepeda

**Narasi VO**

Derailleur mendorong rantai lateral antar sproket kaset belakang berukuran bertingkat menyesuaikan tanjakan dan dataran jalan pengendara sepedanya.
Gir besar meringankan tanjakan sementara gir kecil memperpanjang jarak tempuh per satu putaran kayuhan kaki penggunanya.

**Arahan visual**



### 07. SESUDAHNYA — Rantai yang berpindah mengikuti jalanmu. — Sepeda harian

**Narasi VO**

Di tanjakan rantaimu naik gir besar dan di dataran ia turun gir kecil secara otomatis oleh tuas shifter pengendara.
Derailleur kecil berpegas di belakang rodamu adalah pengubah rasio kayuhan paling cerdas di sepeda modern.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Derailleur (ensiklopedia)
  https://en.wikipedia.org/wiki/Derailleur
- **Wikipedia EN** — Bicycle gearing (ensiklopedia)
  https://en.wikipedia.org/wiki/Bicycle_gearing
- **Britannica** — Bicycle drivetrain — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±121 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±21 dtk — BAB · RANTAI TAK TETAP SATU GIR — Besar kecil bergantian.
- ±23 dtk — BAB · LENGAN PEGAS MENDORONG RANTAI — Pindah satu gir demi gir.
- ±21 dtk — BAB · TANJAKAN BUTUH GIR BESAR — Rantai ke belakang besar.
- ±22 dtk — BAB · DATAR BUTUH GIR KECIL — Satu putaran jauh melaju.
- ±14 dtk — VONIS/JAWABAN — Satu rantai, banyak rasio kayuhan.
- ±14 dtk — SESUDAHNYA — Rantai yang berpindah mengikuti jalanmu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Rantai berpindah gir dengan sendirinya. / Derailleur memindahkan rantaimu antar gir menyesuaikan beban kayuhan kakimu menanjak.

**BAB · RANTAI TAK TETAP SATU GIR — Besar kecil bergantian.**

Di roda belakang sepeda terpasang kaset sproket bertingkat yang gir-girnya berukuran dari kecil hingga besar berjajar rapat. //
Rantai sepeda dapat dipindahkan melintasi semua gir belakang itu selama pengendara mengayuh di jalanan yang berubah-ubah. //
Keragaman ukuran gir kaset itulah pilihan rasio kayuhan yang tersedia bagi pengendara sepeda di segala medan jalannya.

**BAB · LENGAN PEGAS MENDORONG RANTAI — Pindah satu gir demi gir.**

Lengan derailleur belakang yang berpegas mendorong rantai secara lateral menyamping dari satu sproket gir ke sproket sebelahnya saat tuas shifter digerakkan. //
Dorongan menyamping yang tepat waktu saat rantai bergerak itu memindahkan rantai mulus naik atau turun satu tingkat gir. //
Perpindahan lateral satu tingkat demi tingkat itulah kerja mekanis derailleur setiap kali pengendara mengubah gir sepedanya.

**BAB · TANJAKAN BUTUH GIR BESAR — Rantai ke belakang besar.**

Saat jalan menanjak pengendara memindahkan rantai ke gir belakang yang jauh lebih besar melalui derailleur sepedanya. //
Gir belakang besar itu membuat satu putaran pedal kaki menghasilkan kayuhan yang jauh lebih ringan melawan gravitasi tanjakan curamnya. //
Ringan melawan tanjakan itulah gunanya perpindahan rantai ke gir besar pada kaset belakang sepeda penggunanya.

**BAB · DATAR BUTUH GIR KECIL — Satu putaran jauh melaju.**

Di jalan datar pengendara memindahkan rantai kembali ke gir belakang yang kecil melalui derailleur sepedanya yang sama. //
Gir kecil itu membuat satu putaran pedal kaki menghasilkan jarak tempuh roda yang jauh lebih panjang melaju cepat di dataran. //
Panjang jarak per kayuhan itulah lawan dari ringan menanjak dalam seluruh sistem gir sepeda modern penggunanya.

**VONIS/JAWABAN — Satu rantai, banyak rasio kayuhan.**

Derailleur mendorong rantai lateral antar sproket kaset belakang berukuran bertingkat menyesuaikan tanjakan dan dataran jalan pengendara sepedanya. //
Gir besar meringankan tanjakan sementara gir kecil memperpanjang jarak tempuh per satu putaran kayuhan kaki penggunanya.

**SESUDAHNYA — Rantai yang berpindah mengikuti jalanmu.**

Di tanjakan rantaimu naik gir besar dan di dataran ia turun gir kecil secara otomatis oleh tuas shifter pengendara. //
Derailleur kecil berpegas di belakang rodamu adalah pengubah rasio kayuhan paling cerdas di sepeda modern.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Derailleur belakang sepeda
- Kaset sproket belakang
- Sepeda jalanan dan gunung
- Rasio gir sepeda
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
