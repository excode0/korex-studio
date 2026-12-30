# WebSocket vs Polling — Dua Cara Ponsel Mendengar Kabar

Polling adalah pola klien bertanya ke server secara berkala: sudah ada yang baru? WebSocket menggantikannya dengan satu koneksi persisten berbasis protokolnya sendiri di atas TCP, tempat server dan klien bisa saling mengirim pesan kapan pun tanpa membuka permintaan baru. Batasnya: polling sederhana dan melewati semua infrastruktur HTTP biasa, sedangkan WebSocket butuh pengelolaan koneksi, ping penjaga hidup, dan infrastruktur khusus. Keduanya tetap hidup berdampingan hingga 2026.

Hook: Server menunggumu bertanya terus. Polling membuat klien bertanya berulang, WebSocket membuka satu jalur dua arah yang terus terjaga.

Status: Penjelasan pola arsitektur umum; detail protokol merujuk RFC 6455 untuk WebSocket.

Peringatan konten: Pembahasan jaringan web; contoh kasus bersifat arsitektur umum.

### 02. BAB · BERTANYA TAK HENTI — Sudah ada yang baru? — Polling klasik

**Narasi VO**

Polling bekerja dengan klien mengirim permintaan HTTP berulang pada interval tertentu.
Setiap jawaban kosong membuang sumber daya jaringan dan baterai ponsel percuma.
Pola ini sederhana dan menembus semua firewall karena berbentuk permintaan web biasa.

**Arahan visual**



### 03. BAB · SATU SALURAN DUA ARAH — Server bisa menyapa duluan. — WebSocket

**Narasi VO**

WebSocket membuka satu koneksi TCP persisten yang kedua ujungnya bisa mengirim kapan pun.
Server tidak perlu menunggu ditanya; ia menyapa klien seketika saat ada kabar.
Satu jabat tangan awal di HTTP kemudian berubah menjadi jalur permanen gesit.

**Arahan visual**



### 04. BAB · MENJAGA JALUR TETAP HIDUP — Biaya persisten. — Ping dan reconnect

**Narasi VO**

Koneksi persisten butuh pesan ping berkala agar tidak diputus diam-diam oleh perantara jaringan.
Klien harus menangani putus sambung dan menyambung ulang dengan cerdas.
Infrastruktur server juga harus memegang banyak koneksi terbuka sekaligus.

**Arahan visual**



### 05. BAB · KAPAN MEMILIH MANA — Sederhana vs seketika. — Keputusan arsitek

**Narasi VO**

Polling cukup untuk kabar yang toleran tertunda beberapa detik seperti pembaruan berkala.
WebSocket menang untuk chat, harga bergerak, dan notifikasi yang harus seketika.
Banyak sistem nyata memakai polling untuk data lambat dan WebSocket untuk data hidup.

**Arahan visual**



### 06. VONIS/JAWABAN — Bertanya terus atau dijaga terhubung. — Arsitektur web

**Narasi VO**

Polling menawar kesederhanaan dengan biaya pertanyaan kosong.
WebSocket menawar keseketikaan dengan biaya koneksi persisten.

**Arahan visual**



### 07. SESUDAHNYA — Keduanya masih hidup berdampingan. — Jaringan web

**Narasi VO**

Web bukan medan satu pemenang.
Kebutuhan data menentukan pola yang dipilih arsitek.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — WebSocket (ensiklopedia)
  https://en.wikipedia.org/wiki/WebSocket
- **Wikipedia EN** — Polling — computer science (ensiklopedia)
  https://en.wikipedia.org/wiki/Polling_(computer_science)
- **IETF** — RFC 6455 — WebSocket Protocol (resmi)
  https://www.rfc-editor.org/rfc/rfc6455


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±75 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±14 dtk — BAB · BERTANYA TAK HENTI — Sudah ada yang baru?
- ±15 dtk — BAB · SATU SALURAN DUA ARAH — Server bisa menyapa duluan.
- ±13 dtk — BAB · MENJAGA JALUR TETAP HIDUP — Biaya persisten.
- ±15 dtk — BAB · KAPAN MEMILIH MANA — Sederhana vs seketika.
- ±6 dtk — VONIS/JAWABAN — Bertanya terus atau dijaga terhubung.
- ±5 dtk — SESUDAHNYA — Keduanya masih hidup berdampingan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Server menunggumu bertanya terus. / Polling membuat klien bertanya berulang, WebSocket membuka satu jalur dua arah yang terus terjaga.

**BAB · BERTANYA TAK HENTI — Sudah ada yang baru?**

Polling bekerja dengan klien mengirim permintaan HTTP berulang pada interval tertentu. //
Setiap jawaban kosong membuang sumber daya jaringan dan baterai ponsel percuma. //
Pola ini sederhana dan menembus semua firewall karena berbentuk permintaan web biasa.

**BAB · SATU SALURAN DUA ARAH — Server bisa menyapa duluan.**

WebSocket membuka satu koneksi TCP persisten yang kedua ujungnya bisa mengirim kapan pun. //
Server tidak perlu menunggu ditanya; ia menyapa klien seketika saat ada kabar. //
Satu jabat tangan awal di HTTP kemudian berubah menjadi jalur permanen gesit.

**BAB · MENJAGA JALUR TETAP HIDUP — Biaya persisten.**

Koneksi persisten butuh pesan ping berkala agar tidak diputus diam-diam oleh perantara jaringan. //
Klien harus menangani putus sambung dan menyambung ulang dengan cerdas. //
Infrastruktur server juga harus memegang banyak koneksi terbuka sekaligus.

**BAB · KAPAN MEMILIH MANA — Sederhana vs seketika.**

Polling cukup untuk kabar yang toleran tertunda beberapa detik seperti pembaruan berkala. //
WebSocket menang untuk chat, harga bergerak, dan notifikasi yang harus seketika. //
Banyak sistem nyata memakai polling untuk data lambat dan WebSocket untuk data hidup.

**VONIS/JAWABAN — Bertanya terus atau dijaga terhubung.**

Polling menawar kesederhanaan dengan biaya pertanyaan kosong. //
WebSocket menawar keseketikaan dengan biaya koneksi persisten.

**SESUDAHNYA — Keduanya masih hidup berdampingan.**

Web bukan medan satu pemenang. //
Kebutuhan data menentukan pola yang dipilih arsitek.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Klien polling
- Koneksi WebSocket
- Browser dan server web
- RFC 6455
- HTTP
- TCP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
