# DNS — Buku Telepon Internet

DNS (Domain Name System) adalah hierarki server yang menerjemahkan nama domain yang mudah diingat manusia menjadi alamat IP numerik. Browser bertanya ke resolver rekursif, yang menelusuri root server, server TLD (.com, .id), lalu server otoritatif domain asal sambil memanfaatkan cache dengan TTL. Spesifikasi dasarnya RFC 1034 dan 1035 pada 1983.

Hook: Komputer sebenarnya buta nama google.com. Tanpa DNS, internet berhenti total. Sistem inilah yang menerjemahkan nama menjadi alamat IP lewat hierarki root, TLD, dan otoritatif — dan cache-nya membuat semua itu terasa instan.

Status: Mekanisme hierarkis dan caching DNS adalah standar RFC; implementasi resolver bervariasi antarPenyedia.

Peringatan konten: Konten edukasi jaringan. DNS dijelaskan sebagai infrastruktur publik, bukan alat intrusi.

### 02. BAB · NAMA UNTUK MANUSIA, ANGKA UNTUK MESIN — Browser butuh nomor. — Alamat IP

**Narasi VO**

Server di internet sebenarnya ditemukan lewat alamat IP numerik.
Manusia jauh lebih mudah mengingat nama seperti contoh.id daripada deretan angka.
DNS menjembatani keduanya setiap kali kamu membuka situs.

**Arahan visual**

 Foto nyata: TOKOH · SERVER OTORITATIF (Sakari A. Maaranen).

### 03. BAB · HIERARKI TIGA LAPIS — Bertanya ke atasan. — Root, TLD, otoritatif

**Narasi VO**

Resolver rekursif pertama-tama bertanya ke root server, yang tahu siapa pengelola .com atau .id.
Ia lalu diarahkan ke server TLD, yang tahu server otoritatif domain tujuan.
Server otoritatif pemilik domain akhirnya memberi alamat IP-nya.

**Arahan visual**

 Foto nyata: ARSIP · HIERARKI ROOT–TLD–OTORITATIF (Sakari A. Maaranen).

### 04. BAB · CACHE MEMPERCEPAT — Jawaban disimpan sementara. — TTL catatan

**Narasi VO**

Setiap catatan DNS punya TTL, masa berlaku cache-nya.
Resolver dan browser menyimpan jawaban sampai TTL habis.
Sebagian besar kunjunganmu tidak perlu menelusuri hierarki dari awal.

**Arahan visual**

 Foto nyata: ARSIP · CATATAN DNS DAN TTL (Sakari A. Maaranen).

### 05. BAB · 1983 DITULIS STANDAR — Desain yang awet. — RFC 1034/1035

**Narasi VO**

Pada 1983 Paul Mockapetris menerbitkan spesifikasi DNS dalam RFC 1034 dan 1035.
Desain hierarki terdistribusi itu masih menopang internet hari ini.
Setiap ketikan alamatmu sejak itu melewati buku telepon yang sama.

**Arahan visual**

 Foto nyata: TOKOH · RESOLVER REKURSIF (Sakari A. Maaranen).

### 06. VONIS/JAWABAN — Nama adalah alamat sahabat, IP adalah alamat mesin. — Internet Global

**Narasi VO**

Resolver menelusuri root, TLD, lalu otoritatif, dan cache membuat proses ini nyaris tak terasa.
DNS adalah buku telepon terdistribusi terbesar yang pernah dibuat manusia.

**Arahan visual**



### 07. SESUDAHNYA — DNS‑over‑HTTPS mengubah jalur. — Keamanan DNS

**Narasi VO**

DNS-over-HTTPS dan DNS-over-TLS mengenkripsi pertanyaanmu ke resolver.
Buku teleponnya sama, amplopnya kini tersegel.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Domain Name System (ensiklopedia)
  https://en.wikipedia.org/wiki/Domain_Name_System
- **IETF** — RFC 1034 — Domain names (resmi)
  https://www.rfc-editor.org/rfc/rfc1034.txt
- **IETF** — RFC 1035 — Implementation (resmi)
  https://www.rfc-editor.org/rfc/rfc1035.txt


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±77 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±13 dtk — PROLOG — Hook
- ±12 dtk — BAB · NAMA UNTUK MANUSIA, ANGKA UNTUK MESIN — Browser butuh nomor.
- ±14 dtk — BAB · HIERARKI TIGA LAPIS — Bertanya ke atasan.
- ±10 dtk — BAB · CACHE MEMPERCEPAT — Jawaban disimpan sementara.
- ±13 dtk — BAB · 1983 DITULIS STANDAR — Desain yang awet.
- ±10 dtk — VONIS/JAWABAN — Nama adalah alamat sahabat, IP adalah alamat mesin.
- ±5 dtk — SESUDAHNYA — DNS‑over‑HTTPS mengubah jalur.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Komputer sebenarnya buta nama google.com. / Komputer sebenarnya tidak paham nama seperti itu. / Dialah DNS, sistem yang menerjemahkan nama menjadi deretan angka alamat IP.

**BAB · NAMA UNTUK MANUSIA, ANGKA UNTUK MESIN — Browser butuh nomor.**

Server di internet sebenarnya ditemukan lewat alamat IP numerik. //
Manusia jauh lebih mudah mengingat nama seperti contoh.id daripada deretan angka. //
DNS menjembatani keduanya setiap kali kamu membuka situs.

**BAB · HIERARKI TIGA LAPIS — Bertanya ke atasan.**

Resolver rekursif pertama-tama bertanya ke root server, yang tahu siapa pengelola .com atau .id. //
Ia lalu diarahkan ke server TLD, yang tahu server otoritatif domain tujuan. //
Server otoritatif pemilik domain akhirnya memberi alamat IP-nya.

**BAB · CACHE MEMPERCEPAT — Jawaban disimpan sementara.**

Setiap catatan DNS punya TTL, masa berlaku cache-nya. //
Resolver dan browser menyimpan jawaban sampai TTL habis. //
Sebagian besar kunjunganmu tidak perlu menelusuri hierarki dari awal.

**BAB · 1983 DITULIS STANDAR — Desain yang awet.**

Pada 1983 Paul Mockapetris menerbitkan spesifikasi DNS dalam RFC 1034 dan 1035. //
Desain hierarki terdistribusi itu masih menopang internet hari ini. //
Setiap ketikan alamatmu sejak itu melewati buku telepon yang sama.

**VONIS/JAWABAN — Nama adalah alamat sahabat, IP adalah alamat mesin.**

Resolver menelusuri root, TLD, lalu otoritatif, dan cache membuat proses ini nyaris tak terasa. //
DNS adalah buku telepon terdistribusi terbesar yang pernah dibuat manusia.

**SESUDAHNYA — DNS‑over‑HTTPS mengubah jalur.**

DNS-over-HTTPS dan DNS-over-TLS mengenkripsi pertanyaanmu ke resolver. //
Buku teleponnya sama, amplopnya kini tersegel.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Resolver rekursif
- Server otoritatif
- Hierarki root–TLD–otoritatif
- Catatan DNS dan TTL
- DNS
- HTTPS
- IP
- RFC
- TLD
- TLS
- TTL
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
