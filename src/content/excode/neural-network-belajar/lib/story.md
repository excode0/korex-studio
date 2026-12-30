# Neural Network — Belajar dengan Salah yang Dibenahi

Jaringan saraf tiruan adalah fungsi matematika berlapis neuron buatan yang setiap koneksinya memiliki bobot yang dapat disesuaikan. Pelatihan (training) memberi contoh masukan dan jawaban benar, menghitung kesalahan prediksi, dan memperbarui bobot dengan backpropagation dan gradient descent agar kesalahan berikutnya lebih kecil. Model yang dilatih cukup besar dan data cukup banyak kemudian menggeneralisasi pola pada data baru, tanpa menjadi tiruan biologis otak.

Hook: Neural network tidak belajar seperti manusia membaca buku. Ia menebak, diukur seberapa salah tebakannya, lalu menyesuaikan jutaan tombol kecil bernama bobot ke arah yang mengurangi kesalahan — berulang jutaan kali. Kesalahan yang dibenahi itulah guru satu-satunya.

Status: Mekanisme bobot, backpropagation, dan gradient descent adalah fondasi deep learning modern yangmapan sejak 2010-an.

Peringatan konten: Konten edukasi machine learning. Neural network dijelaskan sebagai fungsi matematika, bukan klaim kesadaran mesin.

### 02. BAB · TEBAK, UKUR SALAH, SESUAIKAN — Kesalahan adalah guru. — Loop belajar

**Narasi VO**

Model diberi contoh dan diminta menebak jawabannya.
Selisih tebakannya dengan jawaban benar dihitung sebagai loss.
Bobot-bobotnya lalu digeser sedikit ke arah yang mengurangi loss itu.

**Arahan visual**



### 03. BAB · JUTAAN TOMBOL KECIL — Setiap sambungan punya angka. — Bobot koneksi

**Narasi VO**

Neuron buatan saling terhubung lewat koneksi berbobot.
Menyesuaikan satu bobot saja tidak mengubah keluaran banyak.
Kekuatan jaringan lahir dari penyesuaian serentak jutaan bobotnya.

**Arahan visual**



### 04. BAB · BACKPROPAGATION MENJALANKAN — Siapa bersalah berapa. — Rantai kesalahan

**Narasi VO**

Backpropagation menghitung berapa besar andil tiap bobot terhadap kesalahan total.
Gradient descent menggerakkannya menuruni lereng loss.
Iterasi kecil yang diulang itulah pelatihan sebenarnya.

**Arahan visual**



### 05. BAB · BUKAN OTAK, TAPI BERGUNA — Model, bukan makhluk. — Generalisasi pola

**Narasi VO**

Setelah cukup contoh, jaringan menebak pola pada data yang belum pernah dilihat.
Keberhasilan ini adalah matematika statistik, bukan pemahaman ala manusia.
Ia meniru pencapaian belajar tanpa meniru biologinya.

**Arahan visual**



### 06. VONIS/JAWABAN — Salah yang dibenahi jutaan kali adalah belajar. — Machine Learning

**Narasi VO**

Bobot disesuaikan dari kesalahan lewat backpropagation sampai pola mengkristal.
Neural network adalah fungsi yang belajar bentuknya dari contoh — bukan otak tiruan.

**Arahan visual**



### 07. SESUDAHNYA — Skala model meledak. — AI Modern

**Narasi VO**

Model modern mencapai ratusan miliar sampai triliunan parameter.
Tombol kecil 2012 itu kini menjadi mesin terbesar di pusat data.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Neural network (ensiklopedia)
  https://en.wikipedia.org/wiki/Neural_network
- **Wikipedia EN** — Backpropagation (ensiklopedia)
  https://en.wikipedia.org/wiki/Backpropagation
- **Nature** — Deep learning — Nature 2015 (resmi)
  https://www.nature.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±74 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±15 dtk — PROLOG — Hook
- ±10 dtk — BAB · TEBAK, UKUR SALAH, SESUAIKAN — Kesalahan adalah guru.
- ±10 dtk — BAB · JUTAAN TOMBOL KECIL — Setiap sambungan punya angka.
- ±10 dtk — BAB · BACKPROPAGATION MENJALANKAN — Siapa bersalah berapa.
- ±12 dtk — BAB · BUKAN OTAK, TAPI BERGUNA — Model, bukan makhluk.
- ±9 dtk — VONIS/JAWABAN — Salah yang dibenahi jutaan kali adalah belajar.
- ±8 dtk — SESUDAHNYA — Skala model meledak.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Neural network tidak belajar seperti manusia membaca buku. / Ia menebak, diukur seberapa salah tebakannya, lalu menyesuaikan jutaan tombol kecil bernama bobot ke arah yang mengurangi kesalahan — berulang jutaan kali. / Kesalahan yang dibenahi itulah guru satu-satunya.

**BAB · TEBAK, UKUR SALAH, SESUAIKAN — Kesalahan adalah guru.**

Model diberi contoh dan diminta menebak jawabannya. //
Selisih tebakannya dengan jawaban benar dihitung sebagai loss. //
Bobot-bobotnya lalu digeser sedikit ke arah yang mengurangi loss itu.

**BAB · JUTAAN TOMBOL KECIL — Setiap sambungan punya angka.**

Neuron buatan saling terhubung lewat koneksi berbobot. //
Menyesuaikan satu bobot saja tidak mengubah keluaran banyak. //
Kekuatan jaringan lahir dari penyesuaian serentak jutaan bobotnya.

**BAB · BACKPROPAGATION MENJALANKAN — Siapa bersalah berapa.**

Backpropagation menghitung berapa besar andil tiap bobot terhadap kesalahan total. //
Gradient descent menggerakkannya menuruni lereng loss. //
Iterasi kecil yang diulang itulah pelatihan sebenarnya.

**BAB · BUKAN OTAK, TAPI BERGUNA — Model, bukan makhluk.**

Setelah cukup contoh, jaringan menebak pola pada data yang belum pernah dilihat. //
Keberhasilan ini adalah matematika statistik, bukan pemahaman ala manusia. //
Ia meniru pencapaian belajar tanpa meniru biologinya.

**VONIS/JAWABAN — Salah yang dibenahi jutaan kali adalah belajar.**

Bobot disesuaikan dari kesalahan lewat backpropagation sampai pola mengkristal. //
Neural network adalah fungsi yang belajar bentuknya dari contoh — bukan otak tiruan.

**SESUDAHNYA — Skala model meledak.**

Model modern mencapai ratusan miliar sampai triliunan parameter. //
Tombol kecil 2012 itu kini menjadi mesin terbesar di pusat data.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Bobot jaringan
- Backpropagation
- GPU pusat data
- Penurunan kesalahan latih
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
