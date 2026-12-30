# Kata Bangun Asisten Suara — Mendesah Mendengar Namanya Disebut

Asisten suara tidak merekam dan mengirimkan setiap kata yang kau ucapkan ke server. Chip prosesor sinyal digital berdaya sangat rendah di ponsel terus-menerus mencocokkan audio mikrofon dengan pola frasa bangun pendek seperti Hai Siri atau OK Google secara lokal. Hanya ketika pola itu cocok, asisten penuh dibangunkan dan sisa perintahmu dikirim untuk diproses. Tanpa berkata bangun yang tepat, audio ruanganmu tetap hanya diolah chip lokal dan dibuang tanpa pernah meninggalkan ponselmu.

Hook: Asisten menunggu namanya disebut. Chip hemat daya di ponselmu terus mendengarkan kata bangun tanpa merekam setiap percakapanmu.

Status: Penjelasan wake word on-device umum; kebijakan retensi audio berbeda per platform dan pengguna dapat meninjau rekaman tersimpan.

Peringatan konten: Pembahasan privasi asisten suara umum; pengguna dapat meninjau dan menghapus riwayat audio di pengaturan akunnya.

### 02. BAB · SELALU MENDENGARKAN NAMA — Sebuah kata kunci. — Chip hemat daya

**Narasi VO**

Chip prosesor sinyal berdaya sangat rendah terus mendengarkan audio di sekeliling ponsel penggunanya.
Ia mencocokkan setiap potongan bunyi dengan pola frasa bangun pendek yang ditentukan saja.
Selama kata bangun belum tercocokkan, tidak ada percakapan yang diteruskan ke mana pun.

**Arahan visual**



### 03. BAB · HANYA COCOK YANG BANGUN — Asisten terbangun. — Pengenalan pola

**Narasi VO**

Begitu pola frasa bangun cocok dikenali chip lokal, asisten suara penuh segera dibangunkan.
Perintah yang kau ucapkan sesudah frasa pemicu itulah yang kemudian dikirim untuk diproses lebih lanjut.
Tanpa kata bangun yang tepat, asisten tetap tidur dan tidak pernah bergerak sama sekali.

**Arahan visual**



### 04. BAB · AUDIO SEBELUMNYA DIBUANG — Dibuang tanpa jejak. — Hanya sesudah nama

**Narasi VO**

Audio ruangan sebelum frasa bangun dikenali hanya diolah chip lokal dan langsung dibuang tanpa jejak.
Audio itu tidak disimpan dan tidak dikirim ke server mana pun selama proses pencocokan lokalnya.
Privasi percakapan keseharianmu dijaga oleh arsitektur dengar lokal yang sempit ini.

**Arahan visual**



### 05. BAB · NAMA LAIN SALAH DENGAAR — Televisi bisa memanggilnya. — Pemicu palsu sesekali

**Narasi VO**

Kata-kata mirip frasa bangun dari televisi atau percakapan dapat sesekali memicu bangun palsu sesaat.
Asisten yang terbangun keliru itu segera kembali tidur begitu menyadari tidak ada perintah nyata.
Kejadian langka itulah yang menunjukkan sistem dengar lokalnya bekerja terus nyata.

**Arahan visual**



### 06. VONIS/JAWABAN — Namamu adalah sakelarnya. — Privasi suara

**Narasi VO**

Chip hemat daya hanya mendengarkan frasa bangun pendek secara lokal.
Audio sebelum nama dibuang tanpa pernah meninggalkan ponsel.

**Arahan visual**



### 07. SESUDAHNYA — Asisten yang tidur dengan sopan. — Asisten suara

**Narasi VO**

Ia menunggu dipanggil namanya sebelum mulai mendengarkan sungguhan.
Percakapanmu tetap milikmu sampai kata bangun diucapkan.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Wake word (ensiklopedia)
  https://en.wikipedia.org/wiki/Wake_word
- **Wikipedia EN** — Digital signal processor (ensiklopedia)
  https://en.wikipedia.org/wiki/Digital_signal_processor
- **Electronic Frontier Foundation** — Voice assistant privacy — EFF (resmi)
  https://www.eff.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±86 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±16 dtk — BAB · SELALU MENDENGARKAN NAMA — Sebuah kata kunci.
- ±17 dtk — BAB · HANYA COCOK YANG BANGUN — Asisten terbangun.
- ±17 dtk — BAB · AUDIO SEBELUMNYA DIBUANG — Dibuang tanpa jejak.
- ±16 dtk — BAB · NAMA LAIN SALAH DENGAAR — Televisi bisa memanggilnya.
- ±7 dtk — VONIS/JAWABAN — Namamu adalah sakelarnya.
- ±6 dtk — SESUDAHNYA — Asisten yang tidur dengan sopan.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Asisten menunggu namanya disebut. / Chip hemat daya di ponselmu terus mendengarkan kata bangun tanpa merekam setiap percakapanmu.

**BAB · SELALU MENDENGARKAN NAMA — Sebuah kata kunci.**

Chip prosesor sinyal berdaya sangat rendah terus mendengarkan audio di sekeliling ponsel penggunanya. //
Ia mencocokkan setiap potongan bunyi dengan pola frasa bangun pendek yang ditentukan saja. //
Selama kata bangun belum tercocokkan, tidak ada percakapan yang diteruskan ke mana pun.

**BAB · HANYA COCOK YANG BANGUN — Asisten terbangun.**

Begitu pola frasa bangun cocok dikenali chip lokal, asisten suara penuh segera dibangunkan. //
Perintah yang kau ucapkan sesudah frasa pemicu itulah yang kemudian dikirim untuk diproses lebih lanjut. //
Tanpa kata bangun yang tepat, asisten tetap tidur dan tidak pernah bergerak sama sekali.

**BAB · AUDIO SEBELUMNYA DIBUANG — Dibuang tanpa jejak.**

Audio ruangan sebelum frasa bangun dikenali hanya diolah chip lokal dan langsung dibuang tanpa jejak. //
Audio itu tidak disimpan dan tidak dikirim ke server mana pun selama proses pencocokan lokalnya. //
Privasi percakapan keseharianmu dijaga oleh arsitektur dengar lokal yang sempit ini.

**BAB · NAMA LAIN SALAH DENGAAR — Televisi bisa memanggilnya.**

Kata-kata mirip frasa bangun dari televisi atau percakapan dapat sesekali memicu bangun palsu sesaat. //
Asisten yang terbangun keliru itu segera kembali tidur begitu menyadari tidak ada perintah nyata. //
Kejadian langka itulah yang menunjukkan sistem dengar lokalnya bekerja terus nyata.

**VONIS/JAWABAN — Namamu adalah sakelarnya.**

Chip hemat daya hanya mendengarkan frasa bangun pendek secara lokal. //
Audio sebelum nama dibuang tanpa pernah meninggalkan ponsel.

**SESUDAHNYA — Asisten yang tidur dengan sopan.**

Ia menunggu dipanggil namanya sebelum mulai mendengarkan sungguhan. //
Percakapanmu tetap milikmu sampai kata bangun diucapkan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Chip DSP kata bangun
- Frasa pemicu asisten
- Ruang bersama pengguna
- Audio perintah setelah bangun
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
