# JIWASRAYA — TABUNGAN PENSIUNAN YANG DIHISAP PASAR SAHAM
**Vertikal 9:16 | Durasi VO aktual ±107 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

PT Asuransi Jiwasraya (BUMN) menempatkan dana nasabah — termasuk program pensiun — pada saham-saham berisiko melalui manajer investasi terkait Heru Hidayat dan Benny Tjokrosaputro. Ketika harga saham anjlok, perusahaan gagal membayar klaim Rp 16,8 triliun. Heru & Benny divonis seumur hidup; eks-direksi Jiwasraya dihukum belasan tahun. Negara menyuntik modal lewat restrukturisasi IFG.

Heru Hidayat & Benny Tjokrosaputro divonis seumur hidup (2020, dikuatkan kasasi). Mantan direksi Jiwasraya divonis penjara belasan tahun. Kerugian negara ditaksir Rp 16,8 triliun oleh Kejagung/BPK.

Peringatan konten: Korupsi keuangan negara. Tidak ada kekerasan.

Pertanyaan sentral yang dijawab narasi: Dana pensiun jadi saham. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/jiwasraya/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Heru Hidayat** (tokoh · TERPIDANA SEUMUR HIDUP) — Pengendali saham & manajer investasi di balik Jiwasraya. · foto: belum tersedia (placeholder berlabel)
- **Benny Tjokrosaputro** (tokoh · TERPIDANA SEUMUR HIDUP) — Pengusaha asuransi/keuangan terkait penempatan dana. · foto: belum tersedia (placeholder berlabel)
- **Hendrisman Rahim dkk.** (tokoh · MANTAN DIREKSI JIWASRAYA) — Direksi yang divonis belasan tahun dalam perkara terpisah. · foto: belum tersedia (placeholder berlabel)
- **Kantor Jiwasraya, Jakarta** (tempat) — BUMN asuransi tempat dana nasabah ditempatkan pada saham berisiko. · foto: ada
- **Pengadilan Tipikor Jakarta** (tempat) — Tempat vonis seumur hidup dijatuhkan (2020). · foto: belum tersedia (placeholder berlabel)
- **Portofolio saham gorengan** (bukti) — Saham-saham kapitalisasi kecil yang dibeli besar-besaran dana Jiwasraya. · foto: ada
- **Angka kerugian Rp 16,8 T** (bukti) — Taksiran kerugian negara oleh Kejagung & BPK. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

Uang pensiunan-buruh negara diputar ke saham gorengan. Ketika pasar jatuh, Rp 16,8 triliun ikut jatuh — dan nama-nama di baliknya dihukum seumur hidup.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Kantor Jiwasraya, Jakarta) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: soft impact.

### 02. BAB · PUTARAN — 2008 – 2017 — 00:12–00:27

**Narasi VO**

Mulai 2008, Jiwasraya menempatkan dana nasabah pada saham-saham kecil melalui manajer terkait. Return yang dijanjikan tinggi; risiko tidak dibuka ke nasabah. Saham-saham itu naik bersama — sampai tidak lagi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dana pensiun jadi saham.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 03. BAB · GAGAL BAYAR — 2018 — 00:27–00:41

**Narasi VO**

2018: Jiwasraya gagal membayar klaim dan manfaat polis yang jatuh tempo. Nasabah pensiunan guru & buruh menunggu tanpa kepastian. Negara mulai menghitung lubang: belasan triliun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Klaim berhenti dibayar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 04. BAB · SEUMUR HIDUP — 2020 — 00:41–00:54

**Narasi VO**

Pengadilan Tipikor memvonis Heru Hidayat dan Benny Tjokrosaputro seumur hidup. Mahkamah Agung menguatkan vonis itu di kasasi. Eks-direksi Jiwasraya menyusul dihukum belasan tahun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Heru & Benny dihukum tertinggi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 05. BAB · RESTRUKTURISASI — 2020 – kini — 00:54–01:12

**Narasi VO**

Pemerintah menyuntik modal lewat holding IFG dan merestrukturisasi polis nasabah. Nasabah menerima sebagian haknya lewat skema baru. Lubang Rp 16,8 triliun tetap tercatat sebagai kerugian negara terbesar versi BUMN asuransi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Negara menambal.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:12–01:29

**Narasi VO**

Heru Hidayat divonis seumur hidup oleh PN Tipikor (2020), dikuatkan kasasi MA. Benny Tjokrosaputro juga divonis seumur hidup dalam perkara terkait. Mantan direksi Jiwasraya divonis belasan tahun dalam sidang terpisah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:29–01:46

**Narasi VO**

Restrukturisasi IFG membayar sebagian hak nasabah lewat polis baru. OJK memperketat pengawasan asuransi BUMN pasca-Jiwasraya & Asabri. Nama ‘Jiwasraya’ kini menjadi kata kerja untuk kegagalan tata kelola asuransi negara.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jiwasraya/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Pensiunan menunggu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi kerugian Rp 16,8 triliun & vonis. Kompas — Vonis seumur hidup Heru Hidayat & Benny Tjokrosaputro. BPK — Kerugian negara Rp16,81 triliun — siaran pers BPK (penyerahan LHP ke Jaksa Agung, 9 Mar 2020).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi kerugian Rp 16,8 triliun & vonis (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://id.wikipedia.org/wiki/Jiwasraya
- **Kompas** — Vonis seumur hidup Heru Hidayat & Benny Tjokrosaputro (berita) · PN Tipikor 2020
  https://www.kompas.com/
- **BPK** — Kerugian negara Rp16,81 triliun — siaran pers BPK (penyerahan LHP ke Jaksa Agung, 9 Mar 2020) (resmi) · dakwaan & audit
  https://www.bpk.go.id/siaran-pers/kerugian-negara-kasus-jiwasraya-rp1681-triliun/
- **Kementerian BUMN** — Restrukturisasi nasabah oleh IFG (resmi) · penyertaan modal negara
  https://www.bumn.go.id/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 5 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py jiwasraya` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/jiwasraya/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±13 dtk — BAB · PUTARAN — Dana pensiun jadi saham.
- ±11 dtk — BAB · GAGAL BAYAR — Klaim berhenti dibayar.
- ±10 dtk — BAB · SEUMUR HIDUP — Heru & Benny dihukum tertinggi.
- ±13 dtk — BAB · RESTRUKTURISASI — Negara menambal.
- ±13 dtk — VONIS/JAWABAN — Seumur hidup untuk dua nama.
- ±13 dtk — SESUDAHNYA — Pensiunan menunggu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Uang pensiunan-buruh negara diputar ke saham gorengan. / Ketika pasar jatuh, Rp 16,8 triliun ikut jatuh — dan nama-nama di baliknya dihukum seumur hidup.

**BAB · PUTARAN — Dana pensiun jadi saham.**

Mulai 2008, Jiwasraya menempatkan dana nasabah pada saham-saham kecil melalui manajer terkait. //
Return yang dijanjikan tinggi; risiko tidak dibuka ke nasabah. //
Saham-saham itu naik bersama — sampai tidak lagi.

**BAB · GAGAL BAYAR — Klaim berhenti dibayar.**

2018: Jiwasraya gagal membayar klaim dan manfaat polis yang jatuh tempo. //
Nasabah pensiunan guru & buruh menunggu tanpa kepastian. //
Negara mulai menghitung lubang: belasan triliun.

**BAB · SEUMUR HIDUP — Heru & Benny dihukum tertinggi.**

Pengadilan Tipikor memvonis Heru Hidayat dan Benny Tjokrosaputro seumur hidup. //
Mahkamah Agung menguatkan vonis itu di kasasi. //
Eks-direksi Jiwasraya menyusul dihukum belasan tahun.

**BAB · RESTRUKTURISASI — Negara menambal.**

Pemerintah menyuntik modal lewat holding IFG dan merestrukturisasi polis nasabah. //
Nasabah menerima sebagian haknya lewat skema baru. //
Lubang Rp 16,8 triliun tetap tercatat sebagai kerugian negara terbesar versi BUMN asuransi.

**VONIS/JAWABAN — Seumur hidup untuk dua nama.**

Heru Hidayat divonis seumur hidup oleh PN Tipikor (2020), dikuatkan kasasi MA. //
Benny Tjokrosaputro juga divonis seumur hidup dalam perkara terkait. //
Mantan direksi Jiwasraya divonis belasan tahun dalam sidang terpisah.

**SESUDAHNYA — Pensiunan menunggu.**

Restrukturisasi IFG membayar sebagian hak nasabah lewat polis baru. //
OJK memperketat pengawasan asuransi BUMN pasca-Jiwasraya & Asabri. //
Nama ‘Jiwasraya’ kini menjadi kata kerja untuk kegagalan tata kelola asuransi negara.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Heru Hidayat
- Benny Tjokrosaputro
- Hendrisman Rahim dkk.
- Kantor Jiwasraya, Jakarta
- Pengadilan Tipikor Jakarta
- Portofolio saham gorengan
- Angka kerugian Rp 16,8 T
- BUMN
- IFG
- MA
- OJK
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
