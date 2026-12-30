# CDN — Konten yang Tinggal di Sebelah Rumahmu

Content Delivery Network adalah jaringan server tepi terdistribusi yang menyalin dan menyajikan konten statis (serta semakin banyak konten dinamis) dari lokasi geografis terdekat ke pengunjung, mengurangi latensi dan beban server asal. DNS/anycast mengarahkan pengguna ke tepi terdekat, dan cache di tepi melayani sebagian besar permintaan tanpa menyentuh origin.

Hook: Saat kamu membuka video dari server di benua lain, datanya mungkin tidak pernah menyeberang samudra. CDN menyalin konten populer ke server tepi di kota terdekatmu, lalu menyajikannya dari sana. Akamai yang didirikan 1998 adalah pelopor jaringan semacam ini.

Status: Akamai didirikan 1998 dan menjadi pelopor CDN komersial; topologi CDN modern melibatkan anycast dan optimasi rute.

Peringatan konten: Konten edukasi infrastruktur web. CDN dijelaskan sebagai jaringan salinan terdistribusi.

### 02. BAB · SALINAN TINGGAL DI SEBELAH — Tidak perlu menyeberang samudra. — Edge terdekat

**Narasi VO**

Konten populer disalin CDN ke server-server tepi di banyak kota.
Browser-mu diarahkan ke salinan terdekat secara geografis.
Video yang kamu tonton mungkin lahir dari gedung beberapa kilometer jauhnya.

**Arahan visual**

 Foto nyata: TOKOH · AKAMAI 1998 (Billykamenides, on behalf of Akamai Technologies).

### 03. BAB · 1998 AKAMAI DIMULAI — Ide salinan terdistribusi. — CDN komersial pertama

**Narasi VO**

Akamai didirikan pada 1998 untuk memecahkan masalah konten web yang lambat dari satu server.
Jaringannya menyalin konten ke puluhan ribu server di seluruh dunia sejak awal.
CDN menjadi tulang punggung halaman web dan streaming modern.

**Arahan visual**

 Foto nyata: TOKOH · AKAMAI 1998 (Billykamenides, on behalf of Akamai Technologies).

### 04. BAB · ORIGIN JARANG DISENTUH — Server asal bernapas. — Cache tepi melayani

**Narasi VO**

Sebagian besar permintaan berhenti dan dijawab cache tepi.
Server asal hanya mengisi ulang cache yang kedaluwarsa atau konten baru.
Lonjakan trafik viral diserap tepi, bukan melumpuhkan asal.

**Arahan visual**

 Foto nyata: TOKOH · AKAMAI 1998 (Billykamenides, on behalf of Akamai Technologies).

### 05. BAB · LATENSI ADALAH JARINGAN — Geografi adalah performa. — Kecepatan cahaya terbatas

**Narasi VO**

Sinyal tidak bisa lebih cepat dari cahaya dalam serat.
Satu-satunya cara mengurangi latensi adalah mendekatkan kontennya.
CDN adalah jawaban fisik atas batas kecepatan cahaya itu.

**Arahan visual**

 Foto nyata: TOKOH · AKAMAI 1998 (Billykamenides, on behalf of Akamai Technologies).

### 06. VONIS/JAWABAN — Konten yang tinggal di sebelah rumahmu. — Infrastruktur Web

**Narasi VO**

CDN menyalin konten ke ratusan kota dan menyajikannya dari tepi terdekatmu.
Origin jarang disentuh — tepi yang bekerja untuk dunia.

**Arahan visual**



### 07. SESUDAHNYA — Komputasi ikut ke tepi. — Edge Computing

**Narasi VO**

Fungsi serverless kini berjalan di tepi CDN juga.
Salinan di sebelah rumah itu kini ikut menghitung.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Content delivery network (ensiklopedia)
  https://en.wikipedia.org/wiki/Content_delivery_network
- **Wikipedia EN** — Akamai Technologies (ensiklopedia)
  https://en.wikipedia.org/wiki/Akamai_Technologies
- **Cloudflare** — What is a CDN — Cloudflare (resmi)
  https://www.cloudflare.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±78 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±12 dtk — BAB · SALINAN TINGGAL DI SEBELAH — Tidak perlu menyeberang samudra.
- ±14 dtk — BAB · 1998 AKAMAI DIMULAI — Ide salinan terdistribusi.
- ±11 dtk — BAB · ORIGIN JARANG DISENTUH — Server asal bernapas.
- ±10 dtk — BAB · LATENSI ADALAH JARINGAN — Geografi adalah performa.
- ±8 dtk — VONIS/JAWABAN — Konten yang tinggal di sebelah rumahmu.
- ±7 dtk — SESUDAHNYA — Komputasi ikut ke tepi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Saat kamu membuka video dari server di benua lain, datanya mungkin tidak pernah menyeberang samudra. / CDN menyalin konten populer ke server tepi di kota terdekatmu, lalu menyajikannya dari sana. / Akamai yang didirikan 1998 adalah pelopor jaringan semacam ini.

**BAB · SALINAN TINGGAL DI SEBELAH — Tidak perlu menyeberang samudra.**

Konten populer disalin CDN ke server-server tepi di banyak kota. //
Browser-mu diarahkan ke salinan terdekat secara geografis. //
Video yang kamu tonton mungkin lahir dari gedung beberapa kilometer jauhnya.

**BAB · 1998 AKAMAI DIMULAI — Ide salinan terdistribusi.**

Akamai didirikan pada 1998 untuk memecahkan masalah konten web yang lambat dari satu server. //
Jaringannya menyalin konten ke puluhan ribu server di seluruh dunia sejak awal. //
CDN menjadi tulang punggung halaman web dan streaming modern.

**BAB · ORIGIN JARANG DISENTUH — Server asal bernapas.**

Sebagian besar permintaan berhenti dan dijawab cache tepi. //
Server asal hanya mengisi ulang cache yang kedaluwarsa atau konten baru. //
Lonjakan trafik viral diserap tepi, bukan melumpuhkan asal.

**BAB · LATENSI ADALAH JARINGAN — Geografi adalah performa.**

Sinyal tidak bisa lebih cepat dari cahaya dalam serat. //
Satu-satunya cara mengurangi latensi adalah mendekatkan kontennya. //
CDN adalah jawaban fisik atas batas kecepatan cahaya itu.

**VONIS/JAWABAN — Konten yang tinggal di sebelah rumahmu.**

CDN menyalin konten ke ratusan kota dan menyajikannya dari tepi terdekatmu. //
Origin jarang disentuh — tepi yang bekerja untuk dunia.

**SESUDAHNYA — Komputasi ikut ke tepi.**

Fungsi serverless kini berjalan di tepi CDN juga. //
Salinan di sebelah rumah itu kini ikut menghitung.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Server tepi (edge)
- Akamai 1998
- Ratusan kota dunia
- Pengarahan anycast
- CDN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
