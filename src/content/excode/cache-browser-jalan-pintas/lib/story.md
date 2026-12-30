# Cache Browser — Jalan Pintas Tanpa Mengambil Buku Lagi

Cache HTTP memungkinkan browser dan cache perantara menyimpan respons sesuai header kendali cache (mis. Cache-Control max-age) dan memvalidasinya dengan validator seperti ETag atau Last-Modified (If-None-Match / If-Modified-Since) untuk menerima 304 Not Modified hemat bandwidth. Mekanisme ini distandardisasi dalam RFC 9111 dan membuat web cepat tanpa membebani server.

Hook: Kunjungan kedua terasa jauh lebih ringan. Itu kerja cache. Itu kerja cache. Browser menyimpan salinan gambar dan skripnya, lalu bertanya satu hal ke server lewat ETag: masih sama? Jawabannya singkat saja, 304, bukan halaman utuh yang diunduh ulang.

Status: RFC 9111 (2022) mengonsolidasikan spesifikasi cache HTTP; header Cache-Control adalah mekanisme utama modern.

Peringatan konten: Konten edukasi kinerja web. Cache browser dijelaskan sebagai penyimpanan salinan respons yang sah.

### 02. BAB · TIDAK UNDUH DARI NOL — Kunjungan kedua lebih ringan. — Salinan lokal

**Narasi VO**

Pada kunjungan pertama browser menyimpan salinan halaman dan asetnya.
Kunjungan berikutnya ia memakai salinan itu bila masih segar menurut header cache.
Gambar dan skrip yang sama tidak perlu menyeberangi internet dua kali.

**Arahan visual**



### 03. BAB · ETAG BERTANYA DULU — Sidik jari ke server. — If-None-Match

**Narasi VO**

Sebelum memakai salinan lama, browser dapat bertanya dengan ETag tersimpannya.
Server menjawab 304 Not Modified bila versinya tidak berubah.
Jawaban singkat itu menghemat seluruh isi halaman.

**Arahan visual**



### 04. BAB · TTL MENENTUKAN SEGAR TIDAKNYA — Jam kedaluwarsa salinan. — Max-age

**Narasi VO**

Header Cache-Control memberi masa segar (max-age) pada setiap respons.
Di dalam masa itu browser tidak perlu bertanya sama sekali.
Sesudah kedaluwarsa, ia memvalidasi ulang ke server.

**Arahan visual**



### 05. BAB · SERVER PUN TERBANTU — Ribuan cache di antara. — Beban berkurang

**Narasi VO**

Cache perantara dan CDN menyimpan salinan untuk banyak pengunjung.
Sebagian besar permintaan berhenti di cache terdekat, bukan server asal.
Web cepat adalah web yang jarang mengambil buku yang sama berulang kali.

**Arahan visual**



### 06. VONIS/JAWABAN — Salinan lokal, pertanyaan singkat. — HTTP Caching

**Narasi VO**

Browser menyimpan respons segar dan memvalidasinya dengan ETag untuk jawaban 304 hemat.
Cache HTTP adalah alasan kunjungan kedua terasa ringan.

**Arahan visual**



### 07. SESUDAHNYA — RFC 9111 mengonsolidasikan. — Standar IETF

**Narasi VO**

Spesifikasi cache modern 2022 merapikan semua aturan lama menjadi satu dokumen.
Jalan pintas browser itu kini adalah infrastruktur resmi web.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Web cache (ensiklopedia)
  https://en.wikipedia.org/wiki/Web_cache
- **IETF** — RFC 9111 — HTTP Caching (resmi)
  https://www.rfc-editor.org/rfc/rfc9111.txt
- **MDN Web Docs** — HTTP caching — MDN (resmi)
  https://developer.mozilla.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±81 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±13 dtk — BAB · TIDAK UNDUH DARI NOL — Kunjungan kedua lebih ringan.
- ±11 dtk — BAB · ETAG BERTANYA DULU — Sidik jari ke server.
- ±11 dtk — BAB · TTL MENENTUKAN SEGAR TIDAKNYA — Jam kedaluwarsa salinan.
- ±13 dtk — BAB · SERVER PUN TERBANTU — Ribuan cache di antara.
- ±8 dtk — VONIS/JAWABAN — Salinan lokal, pertanyaan singkat.
- ±8 dtk — SESUDAHNYA — RFC 9111 mengonsolidasikan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Kunjungan kedua terasa jauh lebih ringan. / Browser menyimpan salinan gambar dan skripnya, lalu bertanya satu hal ke server lewat ETag: masih sama? / Jawabannya singkat saja, 304, bukan halaman utuh yang diunduh ulang.

**BAB · TIDAK UNDUH DARI NOL — Kunjungan kedua lebih ringan.**

Pada kunjungan pertama browser menyimpan salinan halaman dan asetnya. //
Kunjungan berikutnya ia memakai salinan itu bila masih segar menurut header cache. //
Gambar dan skrip yang sama tidak perlu menyeberangi internet dua kali.

**BAB · ETAG BERTANYA DULU — Sidik jari ke server.**

Sebelum memakai salinan lama, browser dapat bertanya dengan ETag tersimpannya. //
Server menjawab 304 Not Modified bila versinya tidak berubah. //
Jawaban singkat itu menghemat seluruh isi halaman.

**BAB · TTL MENENTUKAN SEGAR TIDAKNYA — Jam kedaluwarsa salinan.**

Header Cache-Control memberi masa segar (max-age) pada setiap respons. //
Di dalam masa itu browser tidak perlu bertanya sama sekali. //
Sesudah kedaluwarsa, ia memvalidasi ulang ke server.

**BAB · SERVER PUN TERBANTU — Ribuan cache di antara.**

Cache perantara dan CDN menyimpan salinan untuk banyak pengunjung. //
Sebagian besar permintaan berhenti di cache terdekat, bukan server asal. //
Web cepat adalah web yang jarang mengambil buku yang sama berulang kali.

**VONIS/JAWABAN — Salinan lokal, pertanyaan singkat.**

Browser menyimpan respons segar dan memvalidasinya dengan ETag untuk jawaban 304 hemat. //
Cache HTTP adalah alasan kunjungan kedua terasa ringan.

**SESUDAHNYA — RFC 9111 mengonsolidasikan.**

Spesifikasi cache modern 2022 merapikan semua aturan lama menjadi satu dokumen. //
Jalan pintas browser itu kini adalah infrastruktur resmi web.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- ETag validator
- RFC 9111
- Penyimpanan lokal browser
- Respons 304
- CDN
- HTTP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
