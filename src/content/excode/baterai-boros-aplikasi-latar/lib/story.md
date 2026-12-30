# Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur

Banyak aplikasi terus bekerja di latar belakang ponsel setelah layarnya mati: menyinkronkan data, memutar lokasi, menerima pesan diam, dan menahan prosesor tetap bangun melalui mekanisme wakelock. Setiap terbangun kecil menghabiskan daya baterai yang terakumulasi besar semalaman tanpa disadari pengguna yang mengira ponselnya sedang beristirahat total. Sistem modern seperti Android membatasi aplikasi latar secara agresif sejak versi Doze dan App Standby, tetapi aplikasi yang benar-benar perlu sering membangunkan perangkat induknya kembali.

Hook: Aplikasi diam menguras bateraimu. Ponsel yang tampak tidur sebenarnya dibangunkan terus oleh aplikasi latar yang haus daya.

Status: Penjelasan mekanisme latar Android/iOS umum; kebijakan pembatasan tiap sistem operasi dan produsen berbeda detailnya.

Peringatan konten: Panduan baterai umum; menonaktifkan aplikasi penting latar belakang dapat memengaruhi notifikasi dan fungsi yang diinginkan.

### 02. BAB · LAYAR MATI BUKAN TIDUR — Ponsel tetap bekerja. — Aplikasi latar

**Narasi VO**

Saat layar padam, ponsel tidak serta-merta berhenti bekerja di dalam tubuhnya sama sekali.
Aplikasi latar terus menyinkronkan data, memeriksa pesan, dan melacak lokasi secara berkala.
Pengguna mengira ponsel beristirahat padahal di dalamnya ratusan tugas kecil terus berputar.

**Arahan visual**



### 03. BAB · WAKELOCK MENAHAN BANGUN — Tak boleh tidur. — Kunci prosesor

**Narasi VO**

Aplikasi dapat meminta wakelock yang menahan prosesor ponsel tetap terjaga penuh tanpa layar menyala.
Satu wakelock yang macet dapat membuat prosesor terjaga berjam-jam tanpa henti sama sekali.
Pengurasan seperti inilah yang membuat baterai penuh sore hari menjadi kritis pagi harinya.

**Arahan visual**



### 04. BAB · TERBANGUN BERKALI-KALI KECIL — Tetesan jadi banjir. — Sinkronisasi diam

**Narasi VO**

Sinkronisasi pesan, email, dan pembaruan aplikasi membangunkan ponsel berkali-kali dalam semalam seperlunya.
Setiap terbangun kecil hanya sebentar tetapi ratusan kali jumlahnya menumpuk menjadi pengurasan nyata.
Analogi tetesan air yang menjadi banjir adalah gambaran akurat pengurasan latar itu.

**Arahan visual**



### 05. BAB · SISTEM KINI MEMBATASI — Latar dijinakkan. — Doze dan standby

**Narasi VO**

Android modern membatasi aplikasi latar agresif melalui Doze dan App Standby sejak bertahun-tahun refining.
Aplikasi yang jarang dipakai ditidurkan lebih dalam oleh sistem seiring waktu berlalunya.
Statistik baterai di pengaturan menjadi peta siapa penguras diam-diam di ponselmu.

**Arahan visual**



### 06. VONIS/JAWABAN — Semalaman diam, pagi hari kritis. — Manajemen baterai

**Narasi VO**

Wakelock dan sinkronisasi latar menguras baterai tanpa layar menyala.
Pembatasan sistem modern menjinakkan pengurasan itu sebagian.

**Arahan visual**



### 07. SESUDAHNYA — Ponselmu bekerja saat kau tidur. — Pengaturan ponsel

**Narasi VO**

Statistik baterai menunjukkan siapa yang tidak membiarkan perangkatmu beristirahat.
Membatasi latar aplikasi tak penting adalah penghematan tercepat.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Wakelock (Android) (ensiklopedia)
  https://en.wikipedia.org/wiki/Wakelock_(Android)
- **Wikipedia EN** — Battery optimization — Android (ensiklopedia)
  https://en.wikipedia.org/wiki/Battery_optimization
- **Google Android Developers** — Android — battery usage docs (resmi)
  https://developer.android.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · LAYAR MATI BUKAN TIDUR — Ponsel tetap bekerja.
- ±17 dtk — BAB · WAKELOCK MENAHAN BANGUN — Tak boleh tidur.
- ±15 dtk — BAB · TERBANGUN BERKALI-KALI KECIL — Tetesan jadi banjir.
- ±15 dtk — BAB · SISTEM KINI MEMBATASI — Latar dijinakkan.
- ±7 dtk — VONIS/JAWABAN — Semalaman diam, pagi hari kritis.
- ±7 dtk — SESUDAHNYA — Ponselmu bekerja saat kau tidur.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Aplikasi diam menguras bateraimu. / Ponsel yang tampak tidur sebenarnya dibangunkan terus oleh aplikasi latar yang haus daya.

**BAB · LAYAR MATI BUKAN TIDUR — Ponsel tetap bekerja.**

Saat layar padam, ponsel tidak serta-merta berhenti bekerja di dalam tubuhnya sama sekali. //
Aplikasi latar terus menyinkronkan data, memeriksa pesan, dan melacak lokasi secara berkala. //
Pengguna mengira ponsel beristirahat padahal di dalamnya ratusan tugas kecil terus berputar.

**BAB · WAKELOCK MENAHAN BANGUN — Tak boleh tidur.**

Aplikasi dapat meminta wakelock yang menahan prosesor ponsel tetap terjaga penuh tanpa layar menyala. //
Satu wakelock yang macet dapat membuat prosesor terjaga berjam-jam tanpa henti sama sekali. //
Pengurasan seperti inilah yang membuat baterai penuh sore hari menjadi kritis pagi harinya.

**BAB · TERBANGUN BERKALI-KALI KECIL — Tetesan jadi banjir.**

Sinkronisasi pesan, email, dan pembaruan aplikasi membangunkan ponsel berkali-kali dalam semalam seperlunya. //
Setiap terbangun kecil hanya sebentar tetapi ratusan kali jumlahnya menumpuk menjadi pengurasan nyata. //
Analogi tetesan air yang menjadi banjir adalah gambaran akurat pengurasan latar itu.

**BAB · SISTEM KINI MEMBATASI — Latar dijinakkan.**

Android modern membatasi aplikasi latar agresif melalui Doze dan App Standby sejak bertahun-tahun refining. //
Aplikasi yang jarang dipakai ditidurkan lebih dalam oleh sistem seiring waktu berlalunya. //
Statistik baterai di pengaturan menjadi peta siapa penguras diam-diam di ponselmu.

**VONIS/JAWABAN — Semalaman diam, pagi hari kritis.**

Wakelock dan sinkronisasi latar menguras baterai tanpa layar menyala. //
Pembatasan sistem modern menjinakkan pengurasan itu sebagian.

**SESUDAHNYA — Ponselmu bekerja saat kau tidur.**

Statistik baterai menunjukkan siapa yang tidak membiarkan perangkatmu beristirahat. //
Membatasi latar aplikasi tak penting adalah penghematan tercepat.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Wakelock aplikasi
- Prosesor terjaga
- Ponsel semalaman
- Statistik penggunaan baterai
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
