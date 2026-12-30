# Docker — Satu Kapal untuk Semua Aplikasi

Docker, dirilis open source pada 2013 oleh Solomon Hykes dan tim dotCloud, mempopulerkan container Linux dengan membangun di atas namespace dan cgroups kernel. Container membagikan kernel host, jauh lebih ringan daripada virtual machine dan hypervisor utuh, dan dikemas sebagai image berlapis yang dapat dibagikan dan dijalankan di mana saja dengan runtime kontainer yang kompatibel.

Hook: Di komputerku bisa jalan — kalimat yang menghantui pengembang puluhan tahun. Docker membungkus aplikasi beserta library dan pengaturannya ke dalam 1 peti standar yang sama di laptop, server, dan cloud, sejak 2013. Apa yang berubah dari cara kita mengemas aplikasi?

Status: Docker dipublikasikan 2013 di PyCon; teknologi kontainer Linux mendahuluinya, Docker mempopulerkan kemudahan dan ekosistem imagenya.

Peringatan konten: Konten edukasi virtualisasi ringan. Docker dijelaskan sebagai pemaketan perangkat lunak standar.

### 02. BAB · ‘DI KOMPUTERKU BISA’ SELESAI — Lingkungan ikut terbungkus. — Peti untuk aplikasi

**Narasi VO**

Masalah klasik pengembang: aplikasi jalan di laptop, gagal di server.
Docker membungkus aplikasi beserta library dan pengaturannya dalam satu peti standar.
Peti itu berjalan sama persis di mana pun dibuka.

**Arahan visual**

 Foto nyata: TOKOH · CONTAINER VS VM (Captain Albert E. Theberge, NOAA Corps (ret.)).

### 03. BAB · 2013 DILUNCURKAN — Open source yang meledak. — Solomon Hykes dotCloud

**Narasi VO**

Docker dipublikasikan sebagai open source pada Maret 2013 oleh tim dotCloud.
Dalam hitungan bulan, kontainer menjadi kosakata standar industri perangkat lunak.
Peti-peti kecil itu mengubah cara aplikasi dibangun dan dikirim.

**Arahan visual**

 Foto nyata: ARSIP · LAPTOP HINGGA CLOUD (Software: Docker, Inc. Screenshot: VulcanSphere).

### 04. BAB · RINGAN KARENA BERBAGI KERNEL — Satu kernel, banyak peti. — Beda dengan VM

**Narasi VO**

Container berbagi kernel sistem operasi host, bukan menjalankan OS tamu utuh.
Ia jauh lebih ringan dan mulai dalam hitungan detik dibanding virtual machine.
Hypervisor tidak tadinya ikut berlayar dalam peti ini.

**Arahan visual**

 Foto nyata: ARSIP · IMAGE BERLAPIS (Software: Docker, Inc. Screenshot: VulcanSphere).

### 05. BAB · LAPISAN YANG DIBAGIKAN — Satu lapis dipakai sejuta peti. — Image berstratifikasi

**Narasi VO**

Image Docker tersusun dari lapisan yang dapat dibagikan antaraplikasi.
Mengubah satu bagian hanya mengunduh ulang lapis yang berubah.
Ekonomi berbagi lapis itulah yang membuat kontainer terasa ajaib cepatnya.

**Arahan visual**

 Foto nyata: TOKOH · DOCKER 2013 (Software: Docker, Inc. Screenshot: VulcanSphere).

### 06. VONIS/JAWABAN — Satu peti, semua pelabuhan. — Virtualisasi Kontainer

**Narasi VO**

Kontainer membungkus aplikasi dengan lingkungannya dan berbagi kernel host.
Docker 2013 mengubah ‘di komputerku bisa’ menjadi jaminan industri.

**Arahan visual**



### 07. SESUDAHNYA — Standar runtime terbuka. — Cloud Native

**Narasi VO**

Runtime kontainer kini distandardisasi OCI dan dipakai Kubernetes di mana-mana.
Peti Docker itu menjadi bahasa bersama cloud modern.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Docker (software) (ensiklopedia)
  https://en.wikipedia.org/wiki/Docker_(software)
- **Wikipedia EN** — Containerization (ensiklopedia)
  https://en.wikipedia.org/wiki/Containerization
- **Britannica** — Docker — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±80 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±17 dtk — PROLOG — Hook
- ±12 dtk — BAB · ‘DI KOMPUTERKU BISA’ SELESAI — Lingkungan ikut terbungkus.
- ±12 dtk — BAB · 2013 DILUNCURKAN — Open source yang meledak.
- ±13 dtk — BAB · RINGAN KARENA BERBAGI KERNEL — Satu kernel, banyak peti.
- ±12 dtk — BAB · LAPISAN YANG DIBAGIKAN — Satu lapis dipakai sejuta peti.
- ±7 dtk — VONIS/JAWABAN — Satu peti, semua pelabuhan.
- ±7 dtk — SESUDAHNYA — Standar runtime terbuka.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di komputerku bisa jalan — kalimat yang menghantui pengembang puluhan tahun. / Docker membungkus aplikasi beserta library dan pengaturannya ke dalam 1 peti standar yang sama di laptop, server, dan cloud, sejak 2013. / Apa yang berubah dari cara kita mengemas aplikasi?

**BAB · ‘DI KOMPUTERKU BISA’ SELESAI — Lingkungan ikut terbungkus.**

Masalah klasik pengembang: aplikasi jalan di laptop, gagal di server. //
Docker membungkus aplikasi beserta library dan pengaturannya dalam satu peti standar. //
Peti itu berjalan sama persis di mana pun dibuka.

**BAB · 2013 DILUNCURKAN — Open source yang meledak.**

Docker dipublikasikan sebagai open source pada Maret 2013 oleh tim dotCloud. //
Dalam hitungan bulan, kontainer menjadi kosakata standar industri perangkat lunak. //
Peti-peti kecil itu mengubah cara aplikasi dibangun dan dikirim.

**BAB · RINGAN KARENA BERBAGI KERNEL — Satu kernel, banyak peti.**

Container berbagi kernel sistem operasi host, bukan menjalankan OS tamu utuh. //
Ia jauh lebih ringan dan mulai dalam hitungan detik dibanding virtual machine. //
Hypervisor tidak tadinya ikut berlayar dalam peti ini.

**BAB · LAPISAN YANG DIBAGIKAN — Satu lapis dipakai sejuta peti.**

Image Docker tersusun dari lapisan yang dapat dibagikan antaraplikasi. //
Mengubah satu bagian hanya mengunduh ulang lapis yang berubah. //
Ekonomi berbagi lapis itulah yang membuat kontainer terasa ajaib cepatnya.

**VONIS/JAWABAN — Satu peti, semua pelabuhan.**

Kontainer membungkus aplikasi dengan lingkungannya dan berbagi kernel host. //
Docker 2013 mengubah ‘di komputerku bisa’ menjadi jaminan industri.

**SESUDAHNYA — Standar runtime terbuka.**

Runtime kontainer kini distandardisasi OCI dan dipakai Kubernetes di mana-mana. //
Peti Docker itu menjadi bahasa bersama cloud modern.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Docker 2013
- Container vs VM
- Laptop hingga cloud
- Image berlapis
- OCI
- OS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
