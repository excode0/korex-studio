# OKLAHOMA CITY — GEDUNG FEDERAL YANG DILEDAKKAN DARI DALAM
**Vertikal 9:16 | Durasi VO aktual ±141 detik (voice senja) | Status: historis**

## Ringkasan editorial

19 April 1995, veteran Perang Teluk Timothy McVeigh meledakkan truk Ryder berisi sekitar 2 ton bom ANFO di depan Alfred P. Murrah Federal Building, Oklahoma City. 168 orang tewas, 680 terluka. McVeigh ditangkap jam itu juga karena plat kendaraan. Ia divonis mati federal dan dieksekusi 11 Juni 2001. Rekan Terry Nichols divonis seumur hidup.

Timothy McVeigh divonis mati secara federal (1997) dan dieksekusi 11 Juni 2001 di Terre Haute, Indiana. Terry Nichols divonis seumur hidup tanpa parole (1998) atas peran logistik. 168 orang tewas, 680 terluka. Serangan dilakukan pada peringatan 2 tahun pengepungan Waco.

Peringatan konten: Serangan bom massal terhadap gedung pemerintah. Tanpa visual ledakan.

Pertanyaan sentral yang dijawab narasi: Murrah runtuh. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/oklahoma-city-bombing/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Timothy McVeigh** (tokoh · TERPIDANA MATI · DIEKSEKUSI 2001) — Pelaku utama bom Murrah Building; dieksekusi suntik mati federal. · foto: ada
- **Terry Nichols** (tokoh · TERPIDANA SEUMUR HIDUP) — Rekan yang membantu logistik; seumur hidup tanpa parole. · foto: ada
- **168 korban** (tokoh · KORBAN · TERMASUK 19 ANAK) — Pegawai federal, pengunjung, dan anak-anak di penitipan lantai dua. · foto: ada
- **Alfred P. Murrah Federal Building** (tempat) — Gedung yang hancur separuh pada 19 April 1995. · foto: ada
- **Oklahoma City National Memorial** (tempat) — Monumen 168 kursi kosong untuk setiap korban. · foto: ada
- **Truk Ryder dengan bom ANFO** (bukti) — Kendaraan sewaan yang membawa ±2 ton bahan peledak. · foto: ada
- **Plat tanpa registrasi** (bukti) — Alasan McVeigh langsung ditahan sesudah ledakan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

Pukul 09.02, truk berisi bom pupuk meledak di depan Gedung Federal Murrah. 168 orang tewas dalam hitungan detik — termasuk 19 anak di penitipan anak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Alfred P. Murrah Federal Building) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: soft impact.

### 02. BAB · LEDAKAN ITU — 19 April 1995 · 09.02 — 00:12–00:34

**Narasi VO**

19 April 1995 pukul 09.02, bom truk meledak di depan Gedung Federal Alfred P. Murrah, Oklahoma City. Sepertiga gedung runtuh seketika; kaca beterbangan bermil jauhnya. 168 orang tewas, 680 terluka — termasuk 19 anak di penitipan hari gedung.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Murrah runtuh.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 03. BAB · DITANGKAP JAM ITU — 19 April 1995 · siang — 00:34–00:51

**Narasi VO**

Kurang dari 90 menit setelah ledakan, polisi menahan Timothy McVeigh karena plat kendaraan hilang. Di mobilnya ditemukan senjata dan literatur milisia. Wawancara televisi esok harinya memperlihatkan wajah ‘tersangka Oklahoma’.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Plat yang hilang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 04. BAB · VONIS MATI — 1997 — 00:51–01:08

**Narasi VO**

1997 juri federal memvonis McVeigh mati atas pembunuhan delapan federal. Nichols divonis seumur hidup tanpa parole setahun kemudian. Motif McVeigh: balas dendam atas Waco & Ruby Ridge, menurut dakwaan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: McVeigh dihukum mati federal.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 05. BAB · EKSEKUSI — 11 Juni 2001 — 01:08–01:25

**Narasi VO**

11 Juni 2001, McVeigh dieksekusi di Terre Haute, Indiana — eksekusi federal pertama dalam 38 tahun. Ia menulis kutipan puisi ‘Invictus’ sebagai pernyataan terakhirnya. 168 keluarga menyaksikan dari kejauhan layar tertutup.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: McVeigh disuntik mati.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 06. BAB · 168 KURSI KOSONG — 1995 – kini — 01:25–01:43

**Narasi VO**

Di bekas lokasi gedung kini berdiri Oklahoma City National Memorial: 168 kursi kosong dalam dua baris waktu kejadian. Setiap kursi diukir nama satu korban. Setiap 19 April, bel dibunyikan pukul 09.02 — tepat saat ledakan dulu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Memorial Oklahoma.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:43–02:04

**Narasi VO**

Timothy McVeigh divonis mati federal (1997) dan dieksekusi 11 Juni 2001. Terry Nichols divonis seumur hidup tanpa parole (1998). Serangan menewaskan 168 orang dan melukai sekitar 680 orang lainnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 02:04–02:21

**Narasi VO**

Memorial nasional 168 kursi kini menjadi situs ziarah Amerika yang paling sunyi. Serangan ini menandai kekerasan ekstrem domestik AS pasca-Perang Dingin. 19 April tetap menjadi tanggal pelajaran keamanan gedung federal di seluruh negeri.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oklahoma-city-bombing/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Kursi-kursi kosong itu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi bom Murrah & 168 korban. Wikipedia — Profil McVeigh & eksekusi federal 2001. FBI — Berkas Oklahoma City bombing — FBI.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi bom Murrah & 168 korban (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Oklahoma_City_bombing
- **Wikipedia** — Profil McVeigh & eksekusi federal 2001 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Timothy_McVeigh
- **FBI** — Berkas Oklahoma City bombing — FBI (resmi) · penangkapan & vonis
  https://www.fbi.gov/history/famous-cases/oklahoma-city-bombing
- **BBC News** — Eksekusi McVeigh 11 Juni 2001 (berita) · Terre Haute
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 0 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py oklahoma-city-bombing` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/oklahoma-city-bombing/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±112 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±17 dtk — BAB · LEDAKAN ITU — Murrah runtuh.
- ±13 dtk — BAB · DITANGKAP JAM ITU — Plat yang hilang.
- ±13 dtk — BAB · VONIS MATI — McVeigh dihukum mati federal.
- ±14 dtk — BAB · EKSEKUSI — McVeigh disuntik mati.
- ±16 dtk — BAB · 168 KURSI KOSONG — Memorial Oklahoma.
- ±13 dtk — VONIS/JAWABAN — McVeigh dieksekusi. Nichols seumur hidup.
- ±15 dtk — SESUDAHNYA — Kursi-kursi kosong itu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pukul 09.02, truk berisi bom pupuk meledak di depan Gedung Federal Murrah. / 168 orang tewas dalam hitungan detik — termasuk 19 anak di penitipan anak.

**BAB · LEDAKAN ITU — Murrah runtuh.**

19 April 1995 pukul 09.02, bom truk meledak di depan Gedung Federal Alfred P. / Murrah, Oklahoma City. //
Sepertiga gedung runtuh seketika; kaca beterbangan bermil jauhnya. //
168 orang tewas, 680 terluka — termasuk 19 anak di penitipan hari gedung.

**BAB · DITANGKAP JAM ITU — Plat yang hilang.**

Kurang dari 90 menit setelah ledakan, polisi menahan Timothy McVeigh karena plat kendaraan hilang. //
Di mobilnya ditemukan senjata dan literatur milisia. //
Wawancara televisi esok harinya memperlihatkan wajah ‘tersangka Oklahoma’.

**BAB · VONIS MATI — McVeigh dihukum mati federal.**

1997 juri federal memvonis McVeigh mati atas pembunuhan delapan federal. //
Nichols divonis seumur hidup tanpa parole setahun kemudian. //
Motif McVeigh: balas dendam atas Waco & Ruby Ridge, menurut dakwaan.

**BAB · EKSEKUSI — McVeigh disuntik mati.**

11 Juni 2001, McVeigh dieksekusi di Terre Haute, Indiana — eksekusi federal pertama dalam 38 tahun. //
Ia menulis kutipan puisi ‘Invictus’ sebagai pernyataan terakhirnya. //
168 keluarga menyaksikan dari kejauhan layar tertutup.

**BAB · 168 KURSI KOSONG — Memorial Oklahoma.**

Di bekas lokasi gedung kini berdiri Oklahoma City National Memorial: 168 kursi kosong dalam dua baris waktu kejadian. //
Setiap kursi diukir nama satu korban. //
Setiap 19 April, bel dibunyikan pukul 09.02 — tepat saat ledakan dulu.

**VONIS/JAWABAN — McVeigh dieksekusi. Nichols seumur hidup.**

Timothy McVeigh divonis mati federal (1997) dan dieksekusi 11 Juni 2001. //
Terry Nichols divonis seumur hidup tanpa parole (1998). //
Serangan menewaskan 168 orang dan melukai sekitar 680 orang lainnya.

**SESUDAHNYA — Kursi-kursi kosong itu.**

Memorial nasional 168 kursi kini menjadi situs ziarah Amerika yang paling sunyi. //
Serangan ini menandai kekerasan ekstrem domestik AS pasca-Perang Dingin. //
19 April tetap menjadi tanggal pelajaran keamanan gedung federal di seluruh negeri.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Timothy McVeigh
- Terry Nichols
- 168 korban
- Alfred P. Murrah Federal Building
- Oklahoma City National Memorial
- Truk Ryder dengan bom ANFO
- Plat tanpa registrasi
- AS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
