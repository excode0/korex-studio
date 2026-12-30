# Cookie — Ingatan Kecil Perambanmu

Cookie HTTP adalah potongan kecil data nama-nilai yang dikirim server lewat header Set-Cookie dan disimpan browser, lalu dikirim balik pada permintaan berikutnya ke domain yang sama. Implementation pertama oleh Netscape pada 1994 dan kemudian distandardisasi sebagai RFC 6265. Cookie mengaktifkan sesi login, preferensi, dan keranjang; cookie pihak ketiga dari domain lain dipakai pelacakan iklan dan kini banyak dibatasi browser modern.

Hook: Kenapa situs ingat kamu sudah login, bahasa pilihanmu, dan isi keranjang belanjamu? Jawabannya adalah cookie: berkas teks mungil berisi nama-nilai yang dititipkan server di browsermu, lalu dikembalikan setiap kunjungan berikutnya.

Status: Sejarah Netscape 1994 dan RFC 6265 adalah catatan standar; kebijakan cookie pihak ketiga bervariasi antar-browser.

Peringatan konten: Konten edukasi privasi web. Cookie dijelaskan sebagai mekanisme penyimpanan sisi klien yang standar.

### 02. BAB · SERVER MENITIPKAN CATATAN — Browser menyimpan, bukan server. — Set-Cookie

**Narasi VO**

Saat kamu login, server mengirim cookie sesi lewat header Set-Cookie.
Browser menyimpannya dan mengirimkannya balik di setiap permintaan ke situs itu.
Server membaca catatan itu dan tahu ini kamu, tanpa memeriksa ulang kata sandi.

**Arahan visual**



### 03. BAB · 1994 DARI NETSCAPE — Ingatan web pertama. — Cookie lahir

**Narasi VO**

Netscape memperkenalkan cookie pada 1994 untuk keranjang belanja yang persisten.
Tanpa itu, setiap klik halaman akan terlihat seperti pengunjung baru.
Cookie adalah solusi sederhana untuk protokol web yang stateless.

**Arahan visual**



### 04. BAB · PIHAK KETIGA MENGINTIP — Catatan lintas situs. — Cookie pelacakan iklan

**Narasi VO**

Iklan dari domain lain dapat menitipkan cookie pihak ketiga di halaman yang kamu kunjungi.
Cookie itu memetakan kebiasaanmu melintasi banyak situs milik jaringan iklan.
Browser modern kini membatasi pihak ketiga demi privasi pengguna.

**Arahan visual**



### 05. BAB · MENGHAPUSNYA AMAN — Tidak merusak internet. — Kontrol pengguna

**Narasi VO**

Menghapus cookie biasanya hanya membuatmu keluar dari sesi dan mengatur ulang preferensi.
Situs akan menitipkannya lagi saat kamu kembali dan menyetujui.
Kontrol itu adalah keseimbangan ingatan dan privasi di ujung jarimu.

**Arahan visual**



### 06. VONIS/JAWABAN — Internet ingat karena catatan kecilmu. — Privat Web

**Narasi VO**

Cookie menitipkan nama-nilai di browser dan dikembalikan di setiap kunjungan.
Tanpanya, web yang stateless akan melupakanmu di setiap halaman.

**Arahan visual**



### 07. SESUDAHNYA — Era pasca-cookie pihak ketiga. — Privasi Browser

**Narasi VO**

Browser besar membatasi cookie pelacakan lintas situs secara default.
Ingatan web kini sedang dirundingkan ulang antara kenyamanan dan privasi.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — HTTP cookie (ensiklopedia)
  https://en.wikipedia.org/wiki/HTTP_cookie
- **IETF** — RFC 6265 — HTTP State Management (resmi)
  https://www.rfc-editor.org/rfc/rfc6265.txt
- **MDN** — Cookies — MDN Web Docs (resmi)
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
- ±12 dtk — PROLOG — Hook
- ±14 dtk — BAB · SERVER MENITIPKAN CATATAN — Browser menyimpan, bukan server.
- ±12 dtk — BAB · 1994 DARI NETSCAPE — Ingatan web pertama.
- ±14 dtk — BAB · PIHAK KETIGA MENGINTIP — Catatan lintas situs.
- ±13 dtk — BAB · MENGHAPUSNYA AMAN — Tidak merusak internet.
- ±8 dtk — VONIS/JAWABAN — Internet ingat karena catatan kecilmu.
- ±8 dtk — SESUDAHNYA — Era pasca-cookie pihak ketiga.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Kenapa situs ingat kamu sudah login, bahasa pilihanmu, dan isi keranjang belanjamu? / Jawabannya adalah cookie: berkas teks mungil berisi nama-nilai yang dititipkan server di browsermu, lalu dikembalikan setiap kunjungan berikutnya.

**BAB · SERVER MENITIPKAN CATATAN — Browser menyimpan, bukan server.**

Saat kamu login, server mengirim cookie sesi lewat header Set-Cookie. //
Browser menyimpannya dan mengirimkannya balik di setiap permintaan ke situs itu. //
Server membaca catatan itu dan tahu ini kamu, tanpa memeriksa ulang kata sandi.

**BAB · 1994 DARI NETSCAPE — Ingatan web pertama.**

Netscape memperkenalkan cookie pada 1994 untuk keranjang belanja yang persisten. //
Tanpa itu, setiap klik halaman akan terlihat seperti pengunjung baru. //
Cookie adalah solusi sederhana untuk protokol web yang stateless.

**BAB · PIHAK KETIGA MENGINTIP — Catatan lintas situs.**

Iklan dari domain lain dapat menitipkan cookie pihak ketiga di halaman yang kamu kunjungi. //
Cookie itu memetakan kebiasaanmu melintasi banyak situs milik jaringan iklan. //
Browser modern kini membatasi pihak ketiga demi privasi pengguna.

**BAB · MENGHAPUSNYA AMAN — Tidak merusak internet.**

Menghapus cookie biasanya hanya membuatmu keluar dari sesi dan mengatur ulang preferensi. //
Situs akan menitipkannya lagi saat kamu kembali dan menyetujui. //
Kontrol itu adalah keseimbangan ingatan dan privasi di ujung jarimu.

**VONIS/JAWABAN — Internet ingat karena catatan kecilmu.**

Cookie menitipkan nama-nilai di browser dan dikembalikan di setiap kunjungan. //
Tanpanya, web yang stateless akan melupakanmu di setiap halaman.

**SESUDAHNYA — Era pasca-cookie pihak ketiga.**

Browser besar membatasi cookie pelacakan lintas situs secara default. //
Ingatan web kini sedang dirundingkan ulang antara kenyamanan dan privasi.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Cookie sesi
- RFC 6265
- Penyimpanan browser
- Header Set-Cookie
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
