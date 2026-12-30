# JONBENÉT RAMSEY — NATAL YANG TAK PERNAH USAI
**Vertikal 9:16 | Durasi VO aktual ±112 detik (voice senja) | Status: belum-terpecahkan**

## Ringkasan editorial

JonBenét Ramsey (6) ditemukan tewas di ruang bawah tanah rumah keluarganya di Boulder pada 26 Desember 1996 — sehari setelah catatan tebusan ditemukan. Autopsi menyimpulkan kematian akibat cedera kepala & pencekikan. DNA orang asing ditemukan pada pakaian korban; tidak ada tersangka yang didakwa hingga kini. Jaksa Boulder pada 2008 menyatakan keluarga Ramsey bukan tersangka. Kasus ini tetap terbuka tanpa identitas pelaku resmi.

Tidak ada siapa pun yang pernah didakwa atas kematian JonBenét. Polisi Boulder sempat berhipotesis keluarga; DNA orang asing pada pakaian korban (disertifikasi ulang 2008 & 2020-an oleh laboratorium kriminal) tidak mencocokkan siapa pun terdakwa. Jaksa Boulder pada 2008 menyatakan keluarga bukan tersangka. Kasus resmi tetap terbuka/belum terpecahkan menurut Boulder PD.

Peringatan konten: Kematian anak. Tanpa detail autopsi.

Pertanyaan sentral yang dijawab narasi: Tuntutan US$118.000. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/jonbenet-ramsey/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **JonBenét Ramsey** (tokoh · KORBAN · 6 TAHUN) — Ratu kecantikan anak yang ditemukan tewas 26 Des 1996. · foto: ada
- **John & Patsy Ramsey** (tokoh · ORANG TUA KORBAN · BUKAN TERSANGKA (2008)) — Jaksa Boulder menyatakan bukan tersangka pada 2008. · foto: belum tersedia (placeholder berlabel)
- **Ramsey House, Boulder** (tempat) — Rumah di 755 15th Street tempat catatan tebusan & jasad ditemukan. · foto: ada
- **Boulder Police Department** (tempat) — Penyelidik kasus yang tetap terbuka hingga kini. · foto: belum tersedia (placeholder berlabel)
- **Catatan tebusan 2,5 halaman** (bukti) — Dokumen terpanjang dalam sejarah kriminal AS yang ditemukan di rumah. · foto: ada
- **DNA orang asing pada pakaian** (bukti) — Profil genetik yang tidak mencocokkan terdakwa mana pun hingga kini. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:13

**Narasi VO**

Pagi Natal 1996, rumah keluarga Ramsey di Boulder menemukan catatan tebusan 2,5 halaman. Di ruang bawah tanah, putri mereka yang berusia 6 tahun ditemukan tewas.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Ramsey House, Boulder) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: soft impact.

### 02. BAB · CATATAN ITU — 26 Desember 1996 · pagi — 00:13–00:32

**Narasi VO**

Pagi 26 Desember 1996, Patsy Ramsey menemukan catatan tebusan 2,5 halaman menuntut US$118.000 untuk JonBenét. Polisi tiba; orang tua menunggu telepon yang dijanjikan pukul 10.00. Telepon itu tidak pernah berdering.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tuntutan US$118.000.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 03. BAB · RUANG BAWAH TANAH — 26 Desember 1996 · sore — 00:32–00:47

**Narasi VO**

Sore harinya John Ramsey menemukan jasad JonBenét (6) terbaring di ruang bawah tanah rumah. Autopsi menyimpulkan cedera kepala dan pencekikan sebagai penyebab kematian. Kasus penculikan berubah menjadi pembunuhan anak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Ditemukan oleh ayahnya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 04. BAB · RAMSEY ATAU ORANG ASING? — 1997 – 2008 — 00:47–01:06

**Narasi VO**

Penyidik Boulder berhipotesis keluarga terlibat; media nasional mengejar teori itu bertahun-tahun. Pengujian DNA 2008 menemukan DNA orang asing pada pakaian korban yang tak cocok keluarga. Jaksa Boulder menyatakan keluarga Ramsey bukan tersangka (2008).

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua belas tahun hipotesis.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 05. BAB · MASIH TERBUKA — 2020-an — 01:06–01:20

**Narasi VO**

Pengujian bukti lama dengan teknik baru terus diajukan keluarga & pengacara. Hingga kini tidak ada dakwaan terhadap siapa pun menurut Boulder PD. JonBenét tetap menjadi korban tanpa pelaku resmi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Boulder tidak menutup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:20–01:36

**Narasi VO**

Tidak ada siapa pun yang pernah didakwa atas kematian JonBenét Ramsey. Jaksa Boulder menyatakan keluarga Ramsey bukan tersangka pada 2008. Profil DNA orang asing pada pakaian korban tidak mencocokkan terdakwa mana pun hingga kini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:36–01:51

**Narasi VO**

Rumah Ramsey di Boulder menjadi alamat paling terkenal dalam sejarah kriminal AS. Keluarga Ramsey mendirikan yayasan anak hilang; John Ramsey menulis buku advokasi. Kasus ini mengajarkan bedanya hipotesis media vs bukti pengadilan yang belum ada.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jonbenet-ramsey/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Natal Boulder yang beku.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penemuan, autopsi & DNA belum terpecahkan. Boulder County DA — Pernyataan Jaksa Boulder: keluarga bukan tersangka (2008). Boulder Police Department — Boulder PD: kasus tetap terbuka.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penemuan, autopsi & DNA belum terpecahkan (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/JonBen%C3%A9t_Ramsey
- **Boulder County DA** — Pernyataan Jaksa Boulder: keluarga bukan tersangka (2008) (resmi) · penarikan status tersangka keluarga
  https://www.bouldercounty.gov/
- **Boulder Police Department** — Boulder PD: kasus tetap terbuka (resmi) · status penyelidikan
  https://bouldercolorado.gov/police

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py jonbenet-ramsey` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/jonbenet-ramsey/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±96 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±13 dtk — BAB · CATATAN ITU — Tuntutan US$118.000.
- ±13 dtk — BAB · RUANG BAWAH TANAH — Ditemukan oleh ayahnya.
- ±15 dtk — BAB · RAMSEY ATAU ORANG ASING? — Dua belas tahun hipotesis.
- ±13 dtk — BAB · MASIH TERBUKA — Boulder tidak menutup.
- ±15 dtk — VONIS/JAWABAN — Tidak ada terdakwa. Kasus terbuka.
- ±16 dtk — SESUDAHNYA — Natal Boulder yang beku.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pagi Natal 1996, rumah keluarga Ramsey di Boulder menemukan catatan tebusan 2,5 halaman. / Di ruang bawah tanah, putri mereka yang berusia 6 tahun ditemukan tewas.

**BAB · CATATAN ITU — Tuntutan US$118.000.**

Pagi 26 Desember 1996, Patsy Ramsey menemukan catatan tebusan 2,5 halaman menuntut US$118.000 untuk JonBenét. //
Polisi tiba; orang tua menunggu telepon yang dijanjikan pukul 10.00. //
Telepon itu tidak pernah berdering.

**BAB · RUANG BAWAH TANAH — Ditemukan oleh ayahnya.**

Sore harinya John Ramsey menemukan jasad JonBenét (6) terbaring di ruang bawah tanah rumah. //
Autopsi menyimpulkan cedera kepala dan pencekikan sebagai penyebab kematian. //
Kasus penculikan berubah menjadi pembunuhan anak.

**BAB · RAMSEY ATAU ORANG ASING? — Dua belas tahun hipotesis.**

Penyidik Boulder berhipotesis keluarga terlibat; media nasional mengejar teori itu bertahun-tahun. //
Pengujian DNA 2008 menemukan DNA orang asing pada pakaian korban yang tak cocok keluarga. //
Jaksa Boulder menyatakan keluarga Ramsey bukan tersangka (2008).

**BAB · MASIH TERBUKA — Boulder tidak menutup.**

Pengujian bukti lama dengan teknik baru terus diajukan keluarga & pengacara. //
Hingga kini tidak ada dakwaan terhadap siapa pun menurut Boulder PD. //
JonBenét tetap menjadi korban tanpa pelaku resmi.

**VONIS/JAWABAN — Tidak ada terdakwa. Kasus terbuka.**

Tidak ada siapa pun yang pernah didakwa atas kematian JonBenét Ramsey. //
Jaksa Boulder menyatakan keluarga Ramsey bukan tersangka pada 2008. //
Profil DNA orang asing pada pakaian korban tidak mencocokkan terdakwa mana pun hingga kini.

**SESUDAHNYA — Natal Boulder yang beku.**

Rumah Ramsey di Boulder menjadi alamat paling terkenal dalam sejarah kriminal AS. //
Keluarga Ramsey mendirikan yayasan anak hilang; John Ramsey menulis buku advokasi. //
Kasus ini mengajarkan bedanya hipotesis media vs bukti pengadilan yang belum ada.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- JonBenét Ramsey
- John & Patsy Ramsey
- Ramsey House, Boulder
- Boulder Police Department
- Catatan tebusan 2,5 halaman
- DNA orang asing pada pakaian
- AS
- DNA
- PD
- US
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
