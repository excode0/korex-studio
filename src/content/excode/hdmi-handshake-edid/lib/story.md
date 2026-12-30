# HDMI Handshake EDID — Layar yang Memperkenalkan Dirinya

Saat kabel HDMI dicolokkan, televisi atau monitor tidak langsung menampilkan gambar laptop begitu saja. Monitor mengirimkan blok data EDID melalui pin khusus berisi daftar resolusi, laju refresh, dan kemampuan audio yang didukungnya. Laptop membaca EDID itu lalu menegosiasikan format tampilan yang sama-sama didukung kedua perangkat melalui jabat tangan HDCP dan TMDS sebelum sinyal video akhirnya mengalir. Itulah sebabnya layar yang salah resolusi atau hitam sesaat sering merupakan negosiasi kemampuan yang gagal cocok antar kedua ujung kabel itu.

Hook: TV memperkenalkan dirinya ke laptopmu. Jabat tangan HDMI menukar kemampuan layar agar gambar tampil pada resolusi terbaiknya.

Status: Penjelasan EDID dan HDCP umum standar HDMI; versi dan kemampuan tiap perangkat bervariasi standar HDMI yang didukungnya.

Peringatan konten: Pembahasan antarmuka tampilan umum; kabel dan port bersertifikat menentukan dukungan versi HDMI yang dinegosiasikan.

### 02. BAB · MONITOR MEMPERKENALKAN DIRI — Daftar kemampuan. — EDID dibaca sumber

**Narasi VO**

Monitor mengirimkan blok data EDID melalui pin khusus kabel HDMI begitu sumber menyalakannya untuk pertama kali.
Blok itu berisi daftar nama monitor, resolusi yang didukung, dan laju refresh maksimal layarnya.
Laptop atau pemutar membaca kartu identitas digital itu sebelum memutuskan format tampilannya.

**Arahan visual**



### 03. BAB · NEGOSIASI FORMAT TERBAIK — Tertinggi bersama aman. — Cocokkan kemampuan

**Narasi VO**

Sumber membandingkan daftar kemampuannya sendiri dengan EDID monitor untuk menemukan format tertinggi yang sama-sama didukung.
Kesepakatan format itulah yang menentukan resolusi, kedalaman warna, dan laju refresh gambar akhirnya.
Tanpa kesepakatan bersama itu, gambar tidak akan mengalir sama sekali melainkan layar tetap hitam saja.

**Arahan visual**



### 04. BAB · HDCP MEMBERI IZIN — Sinyal diizinkan mengalir. — Jabat tangan konten

**Narasi VO**

Setelah format disepakati, jabat tangan HDCP menegosiasikan kunci konten antara sumber dan layar penerima.
Bila kunci tidak cocok, sumber menahan sinyal video sehingga layar menampilkan kehitaman perlindungan konten.
Perlindungan salin digital inilah gerbang terakhir sebelum gambar akhirnya muncul di layar.

**Arahan visual**



### 05. BAB · HITAM SESaat ADALAH NEGOSIASI — Jabat tangan berlangsung. — Layar berkedip awal

**Narasi VO**

Kedipan hitam sesaat saat menyambungkan proyektor sering kali adalah proses negosiasi EDID dan HDCP yang sedang berlangsung.
Layar kembali menampilkan gambar begitu kedua perangkat mencapai kesepakatan format bersama yang final.
Fenomena sekejap itu adalah bukti jabat tangan digital yang bekerja di balik setiap colokan HDMI sukses.

**Arahan visual**



### 06. VONIS/JAWABAN — Layar memperkenalkan diri dalam data. — Antarmuka tampil

**Narasi VO**

EDID berisi daftar kemampuan monitor yang dibaca sumber sebelum format disepakati bersama.
Jabat tangan HDCP memberi izin akhir sebelum sinyal video mengalir ke layar.

**Arahan visual**



### 07. SESUDAHNYA — Kedip hitam adalah perundingan. — Layar dan laptop

**Narasi VO**

Detik awal colokan HDMI adalah negosiasi kemampuan antarperangkat yang tak terlihat.
Gambar muncul hanya setelah kedua ujung mencapai kesepakatan digital.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Extended Display Identification Data (ensiklopedia)
  https://en.wikipedia.org/wiki/Extended_Display_Identification_Data
- **Wikipedia EN** — HDMI (ensiklopedia)
  https://en.wikipedia.org/wiki/HDMI
- **HDMI.org** — HDMI Licensing Administrator — official specs (resmi)
  https://www.hdmi.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±96 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±17 dtk — BAB · MONITOR MEMPERKENALKAN DIRI — Daftar kemampuan.
- ±18 dtk — BAB · NEGOSIASI FORMAT TERBAIK — Tertinggi bersama aman.
- ±17 dtk — BAB · HDCP MEMBERI IZIN — Sinyal diizinkan mengalir.
- ±19 dtk — BAB · HITAM SESaat ADALAH NEGOSIASI — Jabat tangan berlangsung.
- ±10 dtk — VONIS/JAWABAN — Layar memperkenalkan diri dalam data.
- ±8 dtk — SESUDAHNYA — Kedip hitam adalah perundingan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

TV memperkenalkan dirinya ke laptopmu. / Jabat tangan HDMI menukar kemampuan layar agar gambar tampil pada resolusi terbaiknya.

**BAB · MONITOR MEMPERKENALKAN DIRI — Daftar kemampuan.**

Monitor mengirimkan blok data EDID melalui pin khusus kabel HDMI begitu sumber menyalakannya untuk pertama kali. //
Blok itu berisi daftar nama monitor, resolusi yang didukung, dan laju refresh maksimal layarnya. //
Laptop atau pemutar membaca kartu identitas digital itu sebelum memutuskan format tampilannya.

**BAB · NEGOSIASI FORMAT TERBAIK — Tertinggi bersama aman.**

Sumber membandingkan daftar kemampuannya sendiri dengan EDID monitor untuk menemukan format tertinggi yang sama-sama didukung. //
Kesepakatan format itulah yang menentukan resolusi, kedalaman warna, dan laju refresh gambar akhirnya. //
Tanpa kesepakatan bersama itu, gambar tidak akan mengalir sama sekali melainkan layar tetap hitam saja.

**BAB · HDCP MEMBERI IZIN — Sinyal diizinkan mengalir.**

Setelah format disepakati, jabat tangan HDCP menegosiasikan kunci konten antara sumber dan layar penerima. //
Bila kunci tidak cocok, sumber menahan sinyal video sehingga layar menampilkan kehitaman perlindungan konten. //
Perlindungan salin digital inilah gerbang terakhir sebelum gambar akhirnya muncul di layar.

**BAB · HITAM SESaat ADALAH NEGOSIASI — Jabat tangan berlangsung.**

Kedipan hitam sesaat saat menyambungkan proyektor sering kali adalah proses negosiasi EDID dan HDCP yang sedang berlangsung. //
Layar kembali menampilkan gambar begitu kedua perangkat mencapai kesepakatan format bersama yang final. //
Fenomena sekejap itu adalah bukti jabat tangan digital yang bekerja di balik setiap colokan HDMI sukses.

**VONIS/JAWABAN — Layar memperkenalkan diri dalam data.**

EDID berisi daftar kemampuan monitor yang dibaca sumber sebelum format disepakati bersama. //
Jabat tangan HDCP memberi izin akhir sebelum sinyal video mengalir ke layar.

**SESUDAHNYA — Kedip hitam adalah perundingan.**

Detik awal colokan HDMI adalah negosiasi kemampuan antarperangkat yang tak terlihat. //
Gambar muncul hanya setelah kedua ujung mencapai kesepakatan digital.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Data EDID monitor
- Jabat tangan HDCP
- Meja kerja dan TV ruang keluarga
- Data EDID resolusi didukung
- EDID
- HDCP
- HDMI
- TV
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
