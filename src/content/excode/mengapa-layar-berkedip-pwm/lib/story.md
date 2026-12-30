# Kenapa Layar Berkedip — PWM di Balik Terangnya

Banyak layar LED mengatur kecerahan dengan pulse-width modulation (PWM): LED dinyalakan dan dimatikan bergantian sangat cepat, dan proporsi waktu menyala menentukan terang yang dirasakan mata. Pada kecerahan rendah proporsi menyala itu kecil sehingga kedipan relatif lebih terasa bagi pengguna sensitif. Frekuensi PWM bervariasi besar antarperangkat, dari ratusan hertz sampai ribuan hertz pada produk modern.

Hook: Layar yang tampak menyala stabil ternyata berkedip ribuan kali per detik. Tekniknya PWM — menyalakan-mematikan lampu ribuan kali demi mengatur terang. Sebagian mata merasakannya sebagai lelah.

Status: Rentang frekuensi PWM adalah orde umum antarperangkat; sensitivitas tiap individu bervariasi dan bukan diagnosis medis.

Peringatan konten: Konten edukasi teknologi layar. Kedipan layar dijelaskan sebagai modulasi terang, bukan klaim bahaya kesehatan mutlak.

### 02. BAB · TERANG DARI KEDIPAN — Mata merata-ratakan. — Menyala–mati bergantian

**Narasi VO**

Layar LED tidak selalu menyala penuh untuk mengatur terangnya.
Ia berkedip ribuan kali per detik dan matamu merata-ratakan kedipan itu menjadi terang stabil.
Semakin lama proporsi menyala, semakin terang layar terasa.

**Arahan visual**



### 03. BAB · REDUP MAKIN TERASA — Di kecerahan rendah. — Proporsi menyala kecil

**Narasi VO**

Pada kecerahan rendah, LED menyala hanya sebagian kecil waktu.
Kedipan yang jarang itu lebih mudah ditangkap mata yang sensitif.
Mode malam dengan terang rendah justru memperparah kedipan relatifnya.

**Arahan visual**



### 04. BAB · FREKUENSI BERBEDA-BEDA — Tiap perangkat berbeda. — Ratusan sampai ribuan Hz

**Narasi VO**

Frekuensi PWM tiap produk berbeda, dari ratusan hertz sampai ribuan hertz pada model modern.
Kamera gerak lambat dapat memperlihatkan kedipan yang tak terlihat mata telanjang.
Angka hertz itulah spesifikasi tak terlihat di balik layar yang nyaman.

**Arahan visual**



### 05. BAB · ALTERNATIF DC DIMMING — Arus dikurangi langsung. — Redup tanpa kedip

**Narasi VO**

Sebagian produsen meredupkan dengan menurunkan arus secara konstan (DC dimming).
Tanpa kedipan, mata sensitif umumnya lebih nyaman pada metode itu.
Dua filsafat mengatur terang kini bersaing di layar premium.

**Arahan visual**



### 06. VONIS/JAWABAN — Terang adalah rata-rata kedipan. — Teknologi Layar

**Narasi VO**

PWM menyalakan-mematikan LED ribuan kali per detik; matamu yang merata-ratakannya.
Redup justru paling terasa — dan DC dimming adalah jawabannya.

**Arahan visual**



### 07. SESUDAHNYA — Frekuensi naik tiap generasi. — Layar Modern

**Narasi VO**

Produsen menaikkan frekuensi PWM dan opsi bebas kedip pada layar baru.
Kedipan tak terlihat itu kini menjadi angka pemasaran layar.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Pulse-width modulation (ensiklopedia)
  https://en.wikipedia.org/wiki/Pulse-width_modulation
- **Wikipedia EN** — PWM dimming in displays (ensiklopedia)
  https://en.wikipedia.org/wiki/Liquid-crystal_display
- **NIST** — Display flicker — NIST notes (resmi)
  https://www.nist.gov/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±79 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±13 dtk — BAB · TERANG DARI KEDIPAN — Mata merata-ratakan.
- ±12 dtk — BAB · REDUP MAKIN TERASA — Di kecerahan rendah.
- ±15 dtk — BAB · FREKUENSI BERBEDA-BEDA — Tiap perangkat berbeda.
- ±12 dtk — BAB · ALTERNATIF DC DIMMING — Arus dikurangi langsung.
- ±8 dtk — VONIS/JAWABAN — Terang adalah rata-rata kedipan.
- ±8 dtk — SESUDAHNYA — Frekuensi naik tiap generasi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Layar yang tampak menyala stabil ternyata berkedip ribuan kali per detik. / Tekniknya PWM — menyalakan-mematikan lampu ribuan kali demi mengatur terang. / Sebagian mata merasakannya sebagai lelah.

**BAB · TERANG DARI KEDIPAN — Mata merata-ratakan.**

Layar LED tidak selalu menyala penuh untuk mengatur terangnya. //
Ia berkedip ribuan kali per detik dan matamu merata-ratakan kedipan itu menjadi terang stabil. //
Semakin lama proporsi menyala, semakin terang layar terasa.

**BAB · REDUP MAKIN TERASA — Di kecerahan rendah.**

Pada kecerahan rendah, LED menyala hanya sebagian kecil waktu. //
Kedipan yang jarang itu lebih mudah ditangkap mata yang sensitif. //
Mode malam dengan terang rendah justru memperparah kedipan relatifnya.

**BAB · FREKUENSI BERBEDA-BEDA — Tiap perangkat berbeda.**

Frekuensi PWM tiap produk berbeda, dari ratusan hertz sampai ribuan hertz pada model modern. //
Kamera gerak lambat dapat memperlihatkan kedipan yang tak terlihat mata telanjang. //
Angka hertz itulah spesifikasi tak terlihat di balik layar yang nyaman.

**BAB · ALTERNATIF DC DIMMING — Arus dikurangi langsung.**

Sebagian produsen meredupkan dengan menurunkan arus secara konstan (DC dimming). //
Tanpa kedipan, mata sensitif umumnya lebih nyaman pada metode itu. //
Dua filsafat mengatur terang kini bersaing di layar premium.

**VONIS/JAWABAN — Terang adalah rata-rata kedipan.**

PWM menyalakan-mematikan LED ribuan kali per detik; matamu yang merata-ratakannya. //
Redup justru paling terasa — dan DC dimming adalah jawabannya.

**SESUDAHNYA — Frekuensi naik tiap generasi.**

Produsen menaikkan frekuensi PWM dan opsi bebas kedip pada layar baru. //
Kedipan tak terlihat itu kini menjadi angka pemasaran layar.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- PWM (pulse-width modulation)
- Kecerahan rendah
- Layar ponsel dan monitor
- Video gerak lambat layar
- DC
- LED
- PWM
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
