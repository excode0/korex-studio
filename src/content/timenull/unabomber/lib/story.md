# UNABOMBER — 17 TAHUN BOM & SATU MANIFESTO
**Vertikal 9:16 | Durasi VO aktual ±152 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Ted Kaczynski — eks-dosen matematika Berkeley — mengirim 16 bom antara 1978 dan 1995, menewaskan 3 orang dan melukai 23. Setelah ia menuntut penerbitan manifesto ‘Industrial Society and Its Future’ (UNABOM) pada 1995, saudaranya David mengenali gaya tulisan dan melapor ke FBI. Kaczynski ditangkap di kabin terpencil Montana pada 3 April 1996 dan divonis seumur hidup tanpa parole (1998). Ia meninggal 2023.

Kaczynski mengaku bersalah 1998 dan divonis seumur hidup tanpa parole dalam plea deal (menghindari hukuman mati). Ia ditemukan tewas di selnya di UNC Medical Center/penjara federal 10 Juni 2023 — menurut Biro Penjara Federal, bunuh diri. Tiga orang tewas, 23 terluka dari 16 bom antara 1978–1995.

Peringatan konten: Bom surat. Tanpa detail konstruksi bom.

Pertanyaan sentral yang dijawab narasi: Universitas Northwestern. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/unabomber/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Theodore Kaczynski** (tokoh · TERPIDANA SEUMUR HIDUP · WAFAT 2023) — ‘Unabomber’; mengaku bersalah 1998, seumur hidup tanpa parole. · foto: ada
- **David Kaczynski** (tokoh · SAUDARA PENGIZIN · PELAPOR) — Mengenali tulisan kakaknya dan melapor ke FBI pada 1996. · foto: ada
- **Gilbert Murray** (tokoh · KORBAN TEWAS TERAKHIR) — Presiden asosiasi kayu yang dibunuh (1995) — bom terakhir Kaczynski. · foto: belum tersedia (placeholder berlabel)
- **Kabin Montana, Lincoln** (tempat) — Tempat Kaczynski ditangkap FBI 3 April 1996. · foto: ada
- **ADMAX Florence, Colorado** (tempat) — Penjara supermax tempat Kaczynski menjalani seumur hidup. · foto: ada
- **Manifesto UNABOM 35.000 kata** (bukti) — Teks yang diterbitkan NYT & WaPo pada 1995 atas tuntutan Kaczynski. · foto: ada
- **Kabin berisi bahan bom** (bukti) — Bukti yang ditemukan FBI di kabin Montana saat penangkapan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

Selama 17 tahun, paket-paket misterius meledak di universitas dan maskapai. Penulisnya menuntut agar medianya menerbitkan manifesto 35.000 kata.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Kabin Montana, Lincoln) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: soft impact.

### 02. BAB · BOM PERTAMA — 25 Mei 1978 — 00:11–00:28

**Narasi VO**

25 Mei 1978, bom surat meledak di Universitas Northwestern — seorang satpam terluka. FBI menamai pelakunya UNABOM (University and Airline Bombing). Selama 17 tahun, paket-paket itu terus meledak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Universitas Northwestern.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 03. BAB · TARGET MELUAS — 1985 — 00:28–00:46

**Narasi VO**

1985, bom di toko komputer Sacramento menewaskan pemiliknya Hugh Scrutton. Target berikutnya profesor, eksekutif iklan, dan agen CIA. FBI menghimpun profil: pria putih pintar yang membenci teknologi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Toko komputer & universitas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 04. BAB · MANIFESTO — 1995 — 00:46–01:05

**Narasi VO**

1995 Kaczynski menuntut surat kabar menerbitkan manifesto 35.000 katanya — atau pembunuhan berlanjut. New York Times dan Washington Post menerbitkannya serentak. David Kaczynski membaca teks itu dan mengenali tulisan kakaknya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Terbitkan atau berhenti = bom jalan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 05. BAB · DITANGKAP — 3 April 1996 — 01:05–01:22

**Narasi VO**

3 April 1996, FBI menangkap Ted Kaczynski di kabin terpencil dekat Lincoln, Montana. Di dalamnya ditemukan bahan peledak, bom jadi, dan draf manuskrip. Pria yang 17 tahun tidak teridentifikasi akhirnya berwajah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kabin Montana.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 06. BAB · MENGAKU BERSALAH — 1998 — 01:22–01:35

**Narasi VO**

Kaczynski mengaku bersalah dalam plea deal yang menyelamatkannya dari hukuman mati. Hakim menjatuhkan seumur hidup tanpa kemungkinan pembebasan bersyarat. Ia dipenjara di ADX Florence hingga kematiannya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seumur hidup tanpa parole.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 07. BAB · TEWAS DI SEL — 10 Juni 2023 — 01:35–01:50

**Narasi VO**

10 Juni 2023, Ted Kaczynski ditemukan tewas di selnya menurut Biro Penjara Federal. Penyebab resmi: bunuh diri. Tiga korban tewas dan 23 terluka tetap menjadi angka final kasusnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kaczynski wafat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:50–02:15

**Narasi VO**

Ted Kaczynski mengaku bersalah (1998) dan divonis seumur hidup tanpa parole. 16 bom antara 1978–1995 menewaskan 3 orang dan melukai 23 orang. Ia tewas di sel pada 10 Juni 2023 menurut Biro Penjara Federal.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:15–02:32

**Narasi VO**

Manifesto UNABOM tetap dikutip dalam studi radikalisme teknologi hingga hari ini. FBI menjadikan kasus ini pelajaran profil pelaku tunggal berkepanjangan. David Kaczynski mendirikan advokasi korban kekerasan — dari pendukung hukuman mati menjadi juru damai.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/unabomber/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Manifesto yang dibaca dunia.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil Unabomber, 16 bom & vonis seumur hidup. Wikipedia — Isi manifesto UNABOM (1995). FBI — Berkas Unabomber — FBI.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil Unabomber, 16 bom & vonis seumur hidup (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Ted_Kaczynski
- **Wikipedia** — Isi manifesto UNABOM (1995) (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Industrial_Society_and_Its_Future
- **FBI** — Berkas Unabomber — FBI (resmi) · penangkapan Montana 1996
  https://www.fbi.gov/history/famous-cases/unabomber
- **AP / Biro Penjara Federal** — Kematian Kaczynski 10 Juni 2023 (berita) · tewas di sel, bunuh diri resmi
  https://apnews.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py unabomber` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/unabomber/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±113 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±12 dtk — BAB · BOM PERTAMA — Universitas Northwestern.
- ±12 dtk — BAB · TARGET MELUAS — Toko komputer & universitas.
- ±13 dtk — BAB · MANIFESTO — Terbitkan atau berhenti = bom jalan.
- ±14 dtk — BAB · DITANGKAP — Kabin Montana.
- ±12 dtk — BAB · MENGAKU BERSALAH — Seumur hidup tanpa parole.
- ±12 dtk — BAB · TEWAS DI SEL — Kaczynski wafat.
- ±15 dtk — VONIS/JAWABAN — Seumur hidup tanpa parole.
- ±15 dtk — SESUDAHNYA — Manifesto yang dibaca dunia.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Selama 17 tahun, paket-paket misterius meledak di universitas dan maskapai. / Penulisnya menuntut agar medianya menerbitkan manifesto 35.000 kata.

**BAB · BOM PERTAMA — Universitas Northwestern.**

25 Mei 1978, bom surat meledak di Universitas Northwestern — seorang satpam terluka. //
FBI menamai pelakunya UNABOM (University and Airline Bombing). //
Selama 17 tahun, paket-paket itu terus meledak.

**BAB · TARGET MELUAS — Toko komputer & universitas.**

1985, bom di toko komputer Sacramento menewaskan pemiliknya Hugh Scrutton. //
Target berikutnya profesor, eksekutif iklan, dan agen CIA. //
FBI menghimpun profil: pria putih pintar yang membenci teknologi.

**BAB · MANIFESTO — Terbitkan atau berhenti = bom jalan.**

1995 Kaczynski menuntut surat kabar menerbitkan manifesto 35.000 katanya — atau pembunuhan berlanjut. //
New York Times dan Washington Post menerbitkannya serentak. //
David Kaczynski membaca teks itu dan mengenali tulisan kakaknya.

**BAB · DITANGKAP — Kabin Montana.**

3 April 1996, FBI menangkap Ted Kaczynski di kabin terpencil dekat Lincoln, Montana. //
Di dalamnya ditemukan bahan peledak, bom jadi, dan draf manuskrip. //
Pria yang 17 tahun tidak teridentifikasi akhirnya berwajah.

**BAB · MENGAKU BERSALAH — Seumur hidup tanpa parole.**

Kaczynski mengaku bersalah dalam plea deal yang menyelamatkannya dari hukuman mati. //
Hakim menjatuhkan seumur hidup tanpa kemungkinan pembebasan bersyarat. //
Ia dipenjara di ADX Florence hingga kematiannya.

**BAB · TEWAS DI SEL — Kaczynski wafat.**

10 Juni 2023, Ted Kaczynski ditemukan tewas di selnya menurut Biro Penjara Federal. //
Penyebab resmi: bunuh diri. //
Tiga korban tewas dan 23 terluka tetap menjadi angka final kasusnya.

**VONIS/JAWABAN — Seumur hidup tanpa parole.**

Ted Kaczynski mengaku bersalah (1998) dan divonis seumur hidup tanpa parole. //
16 bom antara 1978–1995 menewaskan 3 orang dan melukai 23 orang. //
Ia tewas di sel pada 10 Juni 2023 menurut Biro Penjara Federal.

**SESUDAHNYA — Manifesto yang dibaca dunia.**

Manifesto UNABOM tetap dikutip dalam studi radikalisme teknologi hingga hari ini. //
FBI menjadikan kasus ini pelajaran profil pelaku tunggal berkepanjangan. //
David Kaczynski mendirikan advokasi korban kekerasan — dari pendukung hukuman mati menjadi juru damai.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Theodore Kaczynski
- David Kaczynski
- Gilbert Murray
- Kabin Montana, Lincoln
- ADMAX Florence, Colorado
- Manifesto UNABOM 35.000 kata
- Kabin berisi bahan bom
- ADX
- CIA
- FBI
- UNABOM
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
