# Cara Kerja Algoritma Pencarian — Mesin yang Membaca Web

Mesin pencari bekerja dalam tiga tahap: perayapan (crawling) oleh bot yang mengikuti tautan antarhalaman, pengindeksan yang menyimpan isi dan konteks setiap halaman dalam basis data raksasa, dan pemeringkatan yang memilih urutan hasil terbaik untuk kueri pengguna dalam sepersekian detik. Pemeringkatan modern memakai ratusan sinyal — relevansi kata, kualitas tautan, kecepatan halaman, dan konteks pengguna — termasuk keturunan PageRank yang menilai otoritas melalui jaringan tautan web.

Hook: Mesin pencari membaca seluruh web. Algoritmanya merayapi, mengindeks, dan memeringkat miliaran halaman sebelum kau mengetik.

Status: Penjelasan tahap pencarian publik Google dan mesin sejenis; sinyal dan bobot pemeringkatan adalah ranah internal yang selalu berubah.

Peringatan konten: Pembahasan teknologi pencarian umum; detail sinyal pemeringkatan bersifat rahasia dagang dan berubah berkala.

### 02. BAB · BOT MEMBACA TANPA HENTI — Mengikuti setiap tautan. — Perayapan web

**Narasi VO**

Bot mesin pencari mengikuti tautan dari halaman ke halaman untuk menemukan isi baru di web.
Setiap halaman yang dikunjungi disimpan salinan dan konteks isinya ke dalam indeks.
Basis data indeks itulah yang dicari seketika saat pengguna mengetik kuerinya nanti.

**Arahan visual**



### 03. BAB · INDEKS RAKSASA BAHASA — Kata demi konteks. — Pengindeksan

**Narasi VO**

Pengindeks memecah isi halaman menjadi kata, judul, tautan, dan konteks semantiknya.
Satu kueri kemudian dicocokkan terhadap struktur indeks itu dalam milidetik.
Tanpa indeks raksasa, pencarian harus merayapi web langsung dan memakan waktu berjam-jam.

**Arahan visual**



### 04. BAB · MEMERINGKAT DALAM DETIK — Relevansi dan kualitas. — Ratusan sinyal

**Narasi VO**

Saat kueri masuk, algoritma menilai kandidat halaman berdasar relevansi kata dan ratusan sinyal lain.
Sinyal kualitas seperti tautan masuk, kecepatan muat, dan keamanan halaman ikut menentukan urutan.
Hasil akhirnya disusun dalam sepersekian detik seolah tanpa jeda sama sekali.

**Arahan visual**



### 05. BAB · PAGerank HIDUP TERUS — Otoritas jaringan. — Keturunan tautan

**Narasi VO**

PageRank menilai halaman berdasarkan tautan masuk berbobot dari halaman-halaman penting lainnya.
Prinsip tautan sebagai suara kepercayaan itu hidup terus di algoritma modern dengan banyak tambahan.
Web yang saling menaut adalah jaringan suara yang terus dihitung mesinnya.

**Arahan visual**



### 06. VONIS/JAWABAN — Tiga tahap dalam sepersekian detik. — Mesin pencari

**Narasi VO**

Perayapan, pengindeksan, dan pemeringkatan adalah rangka pencarian modern.
Ratusan sinyal memutuskan urutan jawabanmu.

**Arahan visual**



### 07. SESUDAHNYA — Web terbaca sebelum kau bertanya. — Web global

**Narasi VO**

Indeks raksasa menunggu kuerimu dalam milidetik setiap saat.
Jawaban cepat adalah hasil bacaan sangat lama sebelumnya.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Search engine (ensiklopedia)
  https://en.wikipedia.org/wiki/Search_engine
- **Wikipedia EN** — PageRank (ensiklopedia)
  https://en.wikipedia.org/wiki/PageRank
- **Google** — How Search works — Google (resmi)
  https://www.google.com/search/howsearchworks/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±79 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±16 dtk — BAB · BOT MEMBACA TANPA HENTI — Mengikuti setiap tautan.
- ±14 dtk — BAB · INDEKS RAKSASA BAHASA — Kata demi konteks.
- ±16 dtk — BAB · MEMERINGKAT DALAM DETIK — Relevansi dan kualitas.
- ±15 dtk — BAB · PAGerank HIDUP TERUS — Otoritas jaringan.
- ±5 dtk — VONIS/JAWABAN — Tiga tahap dalam sepersekian detik.
- ±7 dtk — SESUDAHNYA — Web terbaca sebelum kau bertanya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Mesin pencari membaca seluruh web. / Algoritmanya merayapi, mengindeks, dan memeringkat miliaran halaman sebelum kau mengetik.

**BAB · BOT MEMBACA TANPA HENTI — Mengikuti setiap tautan.**

Bot mesin pencari mengikuti tautan dari halaman ke halaman untuk menemukan isi baru di web. //
Setiap halaman yang dikunjungi disimpan salinan dan konteks isinya ke dalam indeks. //
Basis data indeks itulah yang dicari seketika saat pengguna mengetik kuerinya nanti.

**BAB · INDEKS RAKSASA BAHASA — Kata demi konteks.**

Pengindeks memecah isi halaman menjadi kata, judul, tautan, dan konteks semantiknya. //
Satu kueri kemudian dicocokkan terhadap struktur indeks itu dalam milidetik. //
Tanpa indeks raksasa, pencarian harus merayapi web langsung dan memakan waktu berjam-jam.

**BAB · MEMERINGKAT DALAM DETIK — Relevansi dan kualitas.**

Saat kueri masuk, algoritma menilai kandidat halaman berdasar relevansi kata dan ratusan sinyal lain. //
Sinyal kualitas seperti tautan masuk, kecepatan muat, dan keamanan halaman ikut menentukan urutan. //
Hasil akhirnya disusun dalam sepersekian detik seolah tanpa jeda sama sekali.

**BAB · PAGerank HIDUP TERUS — Otoritas jaringan.**

PageRank menilai halaman berdasarkan tautan masuk berbobot dari halaman-halaman penting lainnya. //
Prinsip tautan sebagai suara kepercayaan itu hidup terus di algoritma modern dengan banyak tambahan. //
Web yang saling menaut adalah jaringan suara yang terus dihitung mesinnya.

**VONIS/JAWABAN — Tiga tahap dalam sepersekian detik.**

Perayapan, pengindeksan, dan pemeringkatan adalah rangka pencarian modern. //
Ratusan sinyal memutuskan urutan jawabanmu.

**SESUDAHNYA — Web terbaca sebelum kau bertanya.**

Indeks raksasa menunggu kuerimu dalam milidetik setiap saat. //
Jawaban cepat adalah hasil bacaan sangat lama sebelumnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Bot perayap mesin pencari
- Indeks raksasa
- Web publik global
- Dokumen cara kerja pencarian Google
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
