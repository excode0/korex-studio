# Tor — Bawang Berlapis untuk Anonimitas

Tor (The Onion Router) adalah jaringan anonimitas yang merutekan lalu lintas klien melalui rangkaian tiga relay sukarelawan (entry, middle, exit) dengan enkripsi berlapis gaya bawang. Setiap relay hanya mengetahui hop tetangganya, sehingga pengamat tunggal tidak dapat menghubungkan sumber dengan tujuan. Perangkat lunak Tor dirilis untuk publik pada 2004 oleh Dingledine, Mathewson, dan Syverson dari laboratorium riset angkatan laut dan kemudian proyek independen.

Hook: Pesanmu melewati 3 relay Tor, dibungkus 3 lapis enkripsi seperti bawang. Setiap relay hanya mengupas satu lapis dan hanya tahu tetangganya langsung — tak satu pun tahu asal dan tujuan sekaligus. Sejak 2004 untuk publik. Bisakah pesan punya perjalanan tanpa asal yang diketahui?

Status: Arsitektur tiga relay dan enkripsi ala bawang adalah desain publik Tor; keamanan statistiknya bergantung pada keragaman relay jaringan.

Peringatan konten: Konten edukasi anonimitas jaringan. Tor dijelaskan sebagai teknologi privasi publik, bukan panduan aktivitas ilegal.

### 02. BAB · TIGA LAPIS BAWANG — Satu kupas per relay. — Entry–middle–exit

**Narasi VO**

Pesanmu dibungkus tiga lapis enkripsi sebelum berangkat.
Relay pertama mengupas lapisan luar dan hanya tahu kamu dan relay kedua.
Relay terakhir mengupas sisa lapisan dan meneruskan ke tujuan, tanpa tahu sumbernya.

**Arahan visual**



### 03. BAB · TAK ADA YANG TAHU KEDUANYA — Desain ketidaktahuan. — Pengetahuan parsial

**Narasi VO**

Relay mana pun hanya mengenal tetangga langsungnya dalam rantai.
Tidak ada satu relay pun yang memegang asal dan tujuan sekaligus.
Itulah jantung anonimitas Tor: ketidaktahuan yang terdistribusi.

**Arahan visual**



### 04. BAB · 2004 UNTUK PUBLIK — Dari lab riset jadi proyek nirlaba. — The Onion Router

**Narasi VO**

Tor lahir dari riset di Naval Research Laboratory pada akhir 1990-an.
Pada 2004 perangkat lunaknya dirilis untuk publik dan proyeknya menjadi nirlaba.
Jurnalis dan warga biasa kemudian menjadi pengguna regulernya.

**Arahan visual**



### 05. BAB · LEBIH LAMBAT, LEBIH AMAN — Tiga lompatan sukarelawan. — Harga anonimitas

**Narasi VO**

Rute tiga relay dan enkripsi berlapis menambah latensi dibanding internet langsung.
Kelebihannya adalah pemisahan identitas dari tujuan pada tiap hop.
Tor menukar kecepatan dengan kerahasiaan yang terdistribusi.

**Arahan visual**



### 06. VONIS/JAWABAN — Bawang yang menjaga rahasia. — Anonimitas Jaringan

**Narasi VO**

Tiga relay mengupas tiga lapis, dan tak satu pun tahu asal dan tujuan sekaligus.
Anonimitas Tor lahir dari ketidaktahuan yang dibagi rata.

**Arahan visual**



### 07. SESUDAHNYA — Dipakai luas untuk jurnalisme aman. — Teknologi Privasi

**Narasi VO**

Tor Browser dipakai jurnalis, aktivis, dan peneliti di seluruh dunia.
Bawang 2004 itu kini adalah infrastruktur kebebasan informasi.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Tor (network) (ensiklopedia)
  https://en.wikipedia.org/wiki/Tor_(network)
- **Tor Project** — Tor Project (resmi)
  https://www.torproject.org/
- **Wikipedia EN** — Onion routing (ensiklopedia)
  https://en.wikipedia.org/wiki/Onion_routing


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±81 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±18 dtk — PROLOG — Hook
- ±13 dtk — BAB · TIGA LAPIS BAWANG — Satu kupas per relay.
- ±11 dtk — BAB · TAK ADA YANG TAHU KEDUANYA — Desain ketidaktahuan.
- ±12 dtk — BAB · 2004 UNTUK PUBLIK — Dari lab riset jadi proyek nirlaba.
- ±11 dtk — BAB · LEBIH LAMBAT, LEBIH AMAN — Tiga lompatan sukarelawan.
- ±9 dtk — VONIS/JAWABAN — Bawang yang menjaga rahasia.
- ±7 dtk — SESUDAHNYA — Dipakai luas untuk jurnalisme aman.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pesanmu melewati 3 relay Tor, dibungkus 3 lapis enkripsi seperti bawang. / Setiap relay hanya mengupas satu lapis dan hanya tahu tetangganya langsung — tak satu pun tahu asal dan tujuan sekaligus. / Sejak 2004 untuk publik. / Bisakah pesan punya perjalanan tanpa asal yang diketahui?

**BAB · TIGA LAPIS BAWANG — Satu kupas per relay.**

Pesanmu dibungkus tiga lapis enkripsi sebelum berangkat. //
Relay pertama mengupas lapisan luar dan hanya tahu kamu dan relay kedua. //
Relay terakhir mengupas sisa lapisan dan meneruskan ke tujuan, tanpa tahu sumbernya.

**BAB · TAK ADA YANG TAHU KEDUANYA — Desain ketidaktahuan.**

Relay mana pun hanya mengenal tetangga langsungnya dalam rantai. //
Tidak ada satu relay pun yang memegang asal dan tujuan sekaligus. //
Itulah jantung anonimitas Tor: ketidaktahuan yang terdistribusi.

**BAB · 2004 UNTUK PUBLIK — Dari lab riset jadi proyek nirlaba.**

Tor lahir dari riset di Naval Research Laboratory pada akhir 1990-an. //
Pada 2004 perangkat lunaknya dirilis untuk publik dan proyeknya menjadi nirlaba. //
Jurnalis dan warga biasa kemudian menjadi pengguna regulernya.

**BAB · LEBIH LAMBAT, LEBIH AMAN — Tiga lompatan sukarelawan.**

Rute tiga relay dan enkripsi berlapis menambah latensi dibanding internet langsung. //
Kelebihannya adalah pemisahan identitas dari tujuan pada tiap hop. //
Tor menukar kecepatan dengan kerahasiaan yang terdistribusi.

**VONIS/JAWABAN — Bawang yang menjaga rahasia.**

Tiga relay mengupas tiga lapis, dan tak satu pun tahu asal dan tujuan sekaligus. //
Anonimitas Tor lahir dari ketidaktahuan yang dibagi rata.

**SESUDAHNYA — Dipakai luas untuk jurnalisme aman.**

Tor Browser dipakai jurnalis, aktivis, dan peneliti di seluruh dunia. //
Bawang 2004 itu kini adalah infrastruktur kebebasan informasi.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Tiga relay Tor
- Rilis publik 2004
- Jaringan relay sukarelawan global
- Enkripsi berlapis bawang
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
