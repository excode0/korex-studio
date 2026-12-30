# Mengapa WiFi Lemot saat Ramai — Satu Udara untuk Semua

WiFi rumah memakai medium udara bersama di mana hanya satu perangkat yang boleh bicara pada satu saat dalam satu kanal. Router mengatur giliran bicara itu secara bergantian, sehingga puluhan ponsel, laptop, televisi, dan gawai pintar yang aktif membuat setiap perangkat menunggu lebih lama untuk giliran kirimnya. Interferensi dari jaringan tetangga pada kanal yang sama dan jarak dari router juga menambah waktu tunggu dan pengulangan paket yang gagal terkirim pada percobaan pertama.

Hook: Wifi melambat saat ramai. Puluhan perangkat bergantian bicara pada udara yang sama dan router membagi giliran mereka.

Status: Penjelasan medium bersama WiFi (CSMA/CA) umum; besar dampak bergantung jumlah perangkat, kanal, dan teknologi router.

Peringatan konten: Pembahasan jaringan rumah umum; saran perbaikan bersifat umum dan bergantung kondisi instalasi.

### 02. BAB · HANYA SATU BOLEH BICARA — Antrean di udara. — Medium bersama

**Narasi VO**

Perangkat WiFi mendengarkan dulu sebelum bicara agar tidak bertabrakan dengan transmisi lain di kanalnya.
Satu bicara berlangsung, semua perangkat lain pada kanal itu menunggu gilirannya tiba.
Antrean bicara inilah fondasi cara kerja seluruh jaringan nirkabel rumahmu.

**Arahan visual**



### 03. BAB · PULUHAN REBUT GILIRAN — Lawnmower antrean panjang. — Rumah modern

**Narasi VO**

Rumah modern menyambungkan puluhan perangkat: ponsel, televisi, lampu, kamera, hingga jam tangan.
Semua antrean itu dibagi router bergiliran sehingga tiap perangkat menunggu lebih lama.
Semakin banyak yang bicara, semakin lambat giliran terasa bagi tiap perangkat.

**Arahan visual**



### 04. BAB · TETANGGA IKUT BICARA — Boros udara bersama. — Interferensi kanal

**Narasi VO**

Router tetangga pada kanal yang sama ikut menghabiskan udara yang sama di sekeliling rumahmu.
Perangkatmu harus menunggu kanal kosong dari interferensi asing itu sebelum bicara.
Memilih kanal yang lebih sepi sering memperbaiki kecepatan tanpa mengganti perangkat apa pun.

**Arahan visual**



### 05. BAB · YANG MENANG ADALAH YANG DEKAT — Sinyal lemah diulang. — Jarak router

**Narasi VO**

Perangkat jauh dari router mengirim dengan kecepatan rendah dan sering mengulang paket yang gagal.
Pengulangan itu menyita udara lebih lama dan memperlambat antrean semua perangkat lain.
Memindahkan router ke tengah rumah terpusat sering menjadi perbaikan termurah yang nyata.

**Arahan visual**



### 06. VONIS/JAWABAN — Udara adalah sumber daya antrean. — Jaringan rumah

**Narasi VO**

Satu kanal hanya melayani satu pembicara pada satu saat.
Puluhan perangkat dan tetangga membagi giliran yang sama.

**Arahan visual**



### 07. SESUDAHNYA — Cepat adalah soal giliran. — Wifi rumah

**Narasi VO**

Router tengah dan kanal sepi mengembalikan kecepatan rumahmu.
Semakin sedikit rebutan udara, semakin lapang setiap perangkat.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Wi-Fi (ensiklopedia)
  https://en.wikipedia.org/wiki/Wi-Fi
- **Wikipedia EN** — CSMA/CA (ensiklopedia)
  https://en.wikipedia.org/wiki/CSMA/CA
- **Wi-Fi Alliance** — Wi-Fi Alliance (resmi)
  https://www.wi-fi.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±82 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · HANYA SATU BOLEH BICARA — Antrean di udara.
- ±14 dtk — BAB · PULUHAN REBUT GILIRAN — Lawnmower antrean panjang.
- ±16 dtk — BAB · TETANGGA IKUT BICARA — Boros udara bersama.
- ±16 dtk — BAB · YANG MENANG ADALAH YANG DEKAT — Sinyal lemah diulang.
- ±7 dtk — VONIS/JAWABAN — Udara adalah sumber daya antrean.
- ±7 dtk — SESUDAHNYA — Cepat adalah soal giliran.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Wifi melambat saat ramai. / Puluhan perangkat bergantian bicara pada udara yang sama dan router membagi giliran mereka.

**BAB · HANYA SATU BOLEH BICARA — Antrean di udara.**

Perangkat WiFi mendengarkan dulu sebelum bicara agar tidak bertabrakan dengan transmisi lain di kanalnya. //
Satu bicara berlangsung, semua perangkat lain pada kanal itu menunggu gilirannya tiba. //
Antrean bicara inilah fondasi cara kerja seluruh jaringan nirkabel rumahmu.

**BAB · PULUHAN REBUT GILIRAN — Lawnmower antrean panjang.**

Rumah modern menyambungkan puluhan perangkat: ponsel, televisi, lampu, kamera, hingga jam tangan. //
Semua antrean itu dibagi router bergiliran sehingga tiap perangkat menunggu lebih lama. //
Semakin banyak yang bicara, semakin lambat giliran terasa bagi tiap perangkat.

**BAB · TETANGGA IKUT BICARA — Boros udara bersama.**

Router tetangga pada kanal yang sama ikut menghabiskan udara yang sama di sekeliling rumahmu. //
Perangkatmu harus menunggu kanal kosong dari interferensi asing itu sebelum bicara. //
Memilih kanal yang lebih sepi sering memperbaiki kecepatan tanpa mengganti perangkat apa pun.

**BAB · YANG MENANG ADALAH YANG DEKAT — Sinyal lemah diulang.**

Perangkat jauh dari router mengirim dengan kecepatan rendah dan sering mengulang paket yang gagal. //
Pengulangan itu menyita udara lebih lama dan memperlambat antrean semua perangkat lain. //
Memindahkan router ke tengah rumah terpusat sering menjadi perbaikan termurah yang nyata.

**VONIS/JAWABAN — Udara adalah sumber daya antrean.**

Satu kanal hanya melayani satu pembicara pada satu saat. //
Puluhan perangkat dan tetangga membagi giliran yang sama.

**SESUDAHNYA — Cepat adalah soal giliran.**

Router tengah dan kanal sepi mengembalikan kecepatan rumahmu. //
Semakin sedikit rebutan udara, semakin lapang setiap perangkat.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Medium udara bersama WiFi
- Router rumah
- Rumah padat perangkat
- Analisis kanal WiFi
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
