# Edge Computing — Komputer di Dekat Penggunamu

Edge computing menjalankan kode dan data sedekat mungkin dengan pengguna akhir, pada jaringan tepi (edge) ratusan titik di seluruh dunia, alih-alih memusatkannya di satu pusat data jauh. Fungsi tepi seperti personalisasi halaman, autentikasi cepat, dan pemrosesan API ringan berjalan di server terdekat sehingga latensinya turun drastis dibanding perjalanan ke benua lain. Beda dengan CDN yang meng-cache konten statis, edge mengeksekusi kode dinamis sesuai permintaan setiap pengguna.

Hook: Komputer di dekatmu bekerja. Edge computing memindahkan sebagian kerja aplikasi ke server yang dekat dengan penggunamu di mana pun.

Status: Penjelasan arsitektur edge modern; batas dengan CDN bersifat praktis dan sering tumpang tindih pada penyedia yang sama.

Peringatan konten: Pembahasan infrastruktur awan; contoh latensi bersifat ilustratif umum.

### 02. BAB · JAUH ITU LAMBAT — Cahaya pun butuh waktu. — Masalah jarak

**Narasi VO**

Permintaan ke pusat data di benua lain menempuh perjalanan bolak-balik yang memakan waktu terasa.
Untuk aplikasi interaktif, jeda jarak itu berubah menjadi halaman yang lambat merespons.
Edge computing lahir dari fisika sederhana: lebih dekat berarti lebih cepat.

**Arahan visual**



### 03. BAB · RATUSAN TITIK TEpi — Dekat hampir di mana saja. — Jaringan global

**Narasi VO**

Penyedia awan kini menjalankan fungsi di ratusan kota di seluruh dunia sekaligus.
Permintaan pengguna dirutekan otomatis ke titik tepi terdekat yang tersedia.
Kode yang sama dapat berjalan di semua titik tanpa memikirkan lokasi pusat.

**Arahan visual**



### 04. BAB · BEDA DENGAN CDN — Dinamis, bukan sekadar salinan. — Eksekusi vs cache

**Narasi VO**

CDN menyimpan salinan konten statis agar gambar dan video cepat tiba dari tepi.
Edge mengeksekusi kode dinamis per pengguna: personalisasi, autentikasi, dan logika API ringan.
Batas keduanya kabur pada penyedia modern, tetapi ide dasarnya berbeda.

**Arahan visual**



### 05. BAB · RINGAN DI TEPI, BERAT DI PUSAT — Arsitektur hibrida. — Pembagian kerja

**Narasi VO**

Tugas ringan dan sensitif latensi tinggal di tepi dekat pengguna.
Basis data besar dan komputasi berat tetap berada di pusat data utama.
Kombinasi keduanya adalah pola dominan layanan web modern hingga 2026.

**Arahan visual**



### 06. VONIS/JAWABAN — Dekat adalah fitur arsitektur. — Awan modern

**Narasi VO**

Edge memindahkan kode ke arah pengguna, bukan menunggu pengguna datang.
CDN meng-cache benda mati; edge menjalankan logika hidup.

**Arahan visual**



### 07. SESUDAHNYA — Pusatnya kini di mana-mana. — Internet global

**Narasi VO**

Ratusan titik tepi membuat jawaban terasa lokal di setiap kota.
Fisika cahaya tetap menjadi batas akhir kecepatan.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Edge computing (ensiklopedia)
  https://en.wikipedia.org/wiki/Edge_computing
- **Wikipedia EN** — Content delivery network (ensiklopedia)
  https://en.wikipedia.org/wiki/Content_delivery_network
- **Cloudflare** — Cloudflare Workers docs (resmi)
  https://developers.cloudflare.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±78 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±15 dtk — BAB · JAUH ITU LAMBAT — Cahaya pun butuh waktu.
- ±14 dtk — BAB · RATUSAN TITIK TEpi — Dekat hampir di mana saja.
- ±14 dtk — BAB · BEDA DENGAN CDN — Dinamis, bukan sekadar salinan.
- ±13 dtk — BAB · RINGAN DI TEPI, BERAT DI PUSAT — Arsitektur hibrida.
- ±7 dtk — VONIS/JAWABAN — Dekat adalah fitur arsitektur.
- ±7 dtk — SESUDAHNYA — Pusatnya kini di mana-mana.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Komputer di dekatmu bekerja. / Edge computing memindahkan sebagian kerja aplikasi ke server yang dekat dengan penggunamu di mana pun.

**BAB · JAUH ITU LAMBAT — Cahaya pun butuh waktu.**

Permintaan ke pusat data di benua lain menempuh perjalanan bolak-balik yang memakan waktu terasa. //
Untuk aplikasi interaktif, jeda jarak itu berubah menjadi halaman yang lambat merespons. //
Edge computing lahir dari fisika sederhana: lebih dekat berarti lebih cepat.

**BAB · RATUSAN TITIK TEpi — Dekat hampir di mana saja.**

Penyedia awan kini menjalankan fungsi di ratusan kota di seluruh dunia sekaligus. //
Permintaan pengguna dirutekan otomatis ke titik tepi terdekat yang tersedia. //
Kode yang sama dapat berjalan di semua titik tanpa memikirkan lokasi pusat.

**BAB · BEDA DENGAN CDN — Dinamis, bukan sekadar salinan.**

CDN menyimpan salinan konten statis agar gambar dan video cepat tiba dari tepi. //
Edge mengeksekusi kode dinamis per pengguna: personalisasi, autentikasi, dan logika API ringan. //
Batas keduanya kabur pada penyedia modern, tetapi ide dasarnya berbeda.

**BAB · RINGAN DI TEPI, BERAT DI PUSAT — Arsitektur hibrida.**

Tugas ringan dan sensitif latensi tinggal di tepi dekat pengguna. //
Basis data besar dan komputasi berat tetap berada di pusat data utama. //
Kombinasi keduanya adalah pola dominan layanan web modern hingga 2026.

**VONIS/JAWABAN — Dekat adalah fitur arsitektur.**

Edge memindahkan kode ke arah pengguna, bukan menunggu pengguna datang. //
CDN meng-cache benda mati; edge menjalankan logika hidup.

**SESUDAHNYA — Pusatnya kini di mana-mana.**

Ratusan titik tepi membuat jawaban terasa lokal di setiap kota. //
Fisika cahaya tetap menjadi batas akhir kecepatan.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Server tepi global
- Pusat data terpusat
- Kota-kota pengguna
- Fungsi tepi tanpa server
- API
- CDN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
