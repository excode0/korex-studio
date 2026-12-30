# Visual Script — Kasus Duren Tiga: 32 Hari Cerita yang Runtuh

Versi: **editorial-6.0 / direction-4.0-story** — mengikuti `story.md` terbaru.
Target: vertikal 1080×1920 @30fps, ±180 detik.
Implementasi: `component/scenes.tsx`, `component/graphics.tsx`, `component/primitives.tsx`, `component/story-data.ts`.
Timing saat ini: **estimated-word-paced** (`manifest-narasi.json`); finalisasi setelah VO direkam.
Safe area: caption `bottom 300px`, credit `bottom 236px`.

## 1. Peta narasi → visual

| Scene / Beat | Narasi (kutipan persis) | Tujuan | Visual utama | Jenis aset | Shot & motion | Sync cue | Status aset |
|---|---|---|---|---|---|---|---|
| 01 HOOK | Seorang polisi tewas di rumah dinas atasannya sendiri. | Pembuka | Foto arsip kawasan Duren Tiga + denah abstrak + pin DUREN TIGA | REAL_PHOTO (ARSIP LOKASI) + SVG + TYPOGRAPHY | fullbleed; foto slow zoom 1.00→1.04; denah digambar bertahap | kalimat 1 | `duren-tiga.jpg` (CC BY 3.0) |
| 01 HOOK | Beberapa hari kemudian, publik mendapat penjelasan: katanya, terjadi baku tembak. | Penjelasan awal | Teks penjelas + **BAKU TEMBAK?** | TYPOGRAPHY | teks muncul bertahap; tanda tanya bertahan | "Beberapa hari" / "baku tembak" | tersedia |
| 01 HOOK | Satu polisi menembak, lalu dibalas oleh polisi yang lain. Kedengarannya sederhana. Tapi belakangan, justru muncul pertanyaan besar: kalau memang baku tembak, kenapa cerita itu akhirnya berubah total? | Pertanyaan inti | **LALU, MENGAPA VERSINYA BERUBAH?** | TYPOGRAPHY | reveal saat "Tapi belakangan" | "Satu polisi menembak" / "Tapi belakangan" | tersedia |
| 02 KENALI | Orang yang meninggal itu bernama Nofriansyah Yosua Hutabarat. Umurnya 27 tahun, dan dia bekerja sebagai ajudan keluarga Ferdy Sambo. | Identitas korban | Foto arsip Yosua + kartu identitas (nama, 27 tahun, ajudan keluarga) | REAL_PHOTO + TYPOGRAPHY | portrait dokumenter; kartu masuk dari bawah | awal scene | `yosua.jpg` (public domain) |
| 02 KENALI | Sehari sebelum kejadian, rombongan Sambo berada di Magelang dan bersiap kembali ke Jakarta. | Konteks lokasi | Foto arsip Magelang + peta skematis rute Magelang → Jakarta 7–8 Juli 2022 | REAL_PHOTO (ARSIP LOKASI) + SVG MAP | rute digambar bertahap | "Sehari sebelum" | `magelang.jpg` (FAL) |
| 02 KENALI | Di sana, muncul cerita dari Putri Candrawathi yang kemudian menjadi bagian penting dalam perkara ini. | Masuknya klaim | Foto Putri sidang vonis berlabel TERDAKWA + kartu KLAIM | REAL_PHOTO + TYPOGRAPHY | kartu masuk; peta memudar | "Putri Candrawathi" | `putri.jpg` (CC BY 3.0) |
| 02 KENALI | Putri mengaku Yosua melakukan pelecehan. Namun, di pengadilan, klaim itu dinyatakan tidak dapat dibuktikan menurut hukum. | Klaim + status hukum | Teks klaim + stempel **TIDAK DAPAT DIBUKTIKAN MENURUT HUKUM** | TYPOGRAPHY | teks muncul; stempel menghantam | "Putri mengaku" / "tidak dapat dibuktikan" | tersedia |
| 03 DUREN | Pada 8 Juli 2022, Yosua berada di rumah dinas Sambo di kawasan Duren Tiga, Jakarta. | Lokasi/waktu | Foto arsip Kompleks Duren Tiga + diagram ruang tamu abstrak | REAL_PHOTO (ARSIP LOKASI) + SVG | split composition; diagram digambar | awal scene | `duren-tiga.jpg` |
| 03 DUREN | Menurut dakwaan jaksa, Sambo memerintahkan Richard Eliezer untuk menembak Yosua. Yosua meninggal di ruang tamu. | Dakwaan | Kartu **MENURUT DAKWAAN JAKSA** | TYPOGRAPHY | kartu muncul saat "dakwaan"; "ruang tamu" disorot | "dakwaan" / "ruang tamu" | tersedia |
| 03 DUREN | Pengadilan kemudian menyatakan Sambo menembakkan pistol milik Yosua ke dinding, sehingga kejadian itu tampak seperti baku tembak. | Temuan pengadilan | Kartu **MENURUT PUTUSAN PENGADILAN** | TYPOGRAPHY | kartu muncul terpisah dari dakwaan | "Pengadilan kemudian" | tersedia |
| 03 DUREN | Tetapi, kepada publik, cerita yang disampaikan beberapa hari kemudian justru berbeda. | Jembatan | Teaser **BEBERAPA HARI KEMUDIAN — cerita resmi kepada publik justru berbeda.** | TYPOGRAPHY | reveal | "Tetapi, kepada publik" | tersedia |
| 04 VERSI | Pada 11 Juli, polisi menyampaikan versi awal: Yosua disebut melecehkan istri Sambo, menodongkan pistol, lalu Eliezer membalas tembakan. Itulah cerita yang pertama kali didengar publik. | Versi awal | Kartu **VERSI AWAL POLISI — 11 JULI 2022** dengan tiga klaim | VISUALISASI DOKUMEN | baris muncul per kata kunci | "melecehkan" / "menodongkan" / "membalas" | footage konferensi pers: PLACEHOLDER |
| 04 VERSI | Namun, ada fakta lain yang kemudian terungkap di pengadilan. DVR CCTV di pos keamanan ternyata sudah diganti pada 9 Juli, sehari setelah Yosua meninggal. | Fakta pengadilan | Kartu bergeser/meredup saat "Namun"; panel **DVR POS KEAMANAN DIGANTI — 9 JULI 2022** + ikon kamera/DVR | SVG ILUSTRASI + TYPOGRAPHY | ikon digambar; tanggal muncul saat "9 Juli" | "Namun" / "DVR CCTV" / "9 Juli" | ikon generik berlabel ILUSTRASI CCTV |
| 04 VERSI | Sejak itu, perkara ini tidak lagi sesederhana penjelasan awal. | Penutup scene | Kalimat penutup | TYPOGRAPHY | reveal | "Sejak itu" | tersedia |
| 05 PENYELIDIKAN | Tekanan agar kasus dibuka semakin besar. Pada 12 Juli, Kapolri membentuk tim khusus. Sambo dinonaktifkan dari jabatannya pada 18 Juli, dan Presiden meminta penyelidikan dilakukan tuntas serta transparan. Makam Yosua kemudian dibongkar untuk autopsi ulang pada 27 Juli. | Kronologi | Timeline vertikal 7 titik + panel tekanan | SVG/HTML TIMELINE | node muncul sesuai VO; garis timeline tumbuh | "12 Juli" / "18 Juli" / "Presiden" / "27 Juli" | footage resmi: PLACEHOLDER |
| 05 PENYELIDIKAN | Lalu datang titik balik. Richard Eliezer, yang lebih dulu ditetapkan sebagai tersangka, mengubah keterangannya pada 6 Agustus. Ia mengatakan dirinya diperintah Sambo. | Titik balik | Sorotan 6 AGU + kartu **KETERANGAN ELIEZER BERUBAH** | DATA CARD | panel berganti saat "mengubah keterangannya" | "Lalu datang titik balik" / "6 Agustus" | tersedia |
| 05 PENYELIDIKAN | Tiga hari kemudian, Kapolri menyatakan tidak ada baku tembak, dan Sambo ditetapkan sebagai tersangka. | Payoff | Panel merah **TIDAK ADA BAKU TEMBAK — KAPOLRI 9 AGUSTUS 2022** | TYPOGRAPHY | panel berganti saat frasa disebut | "tidak ada baku tembak" | tersedia |
| 06 BUKTI | Penyelidikan terus berjalan. Pada 22 Agustus, tim forensik gabungan mengumumkan temuan luka tembak: lima luka masuk, empat luka keluar, dan satu peluru bersarang. Tim juga menyatakan tidak ada tanda penyiksaan, sementara jarak tembak tidak dapat dipastikan. | Temuan forensik | Kartu angka **5 / 4 / 1** + dua catatan temuan | DATA VISUALIZATION | angka muncul satu per satu | "lima" / "empat" / "satu peluru" / "penyiksaan" / "jarak tembak" | footage forensik: PLACEHOLDER; label wajib VISUALISASI TEMUAN — BUKAN FOTO JENAZAH |
| 06 BUKTI | Saat perkara masuk pengadilan, dua keterangan saling berhadapan. Sambo membantah memerintahkan pembunuhan. Eliezer bersaksi bahwa perintah itu datang dari Sambo. | Dua versi | Dua kolom **SAMBO MEMBANTAH** dan **ELIEZER BERSAKSI** | TYPOGRAPHY | kartu forensik memudar; dua kolom muncul | "Saat perkara" / "Sambo membantah" / "Eliezer bersaksi" | footage sidang: PLACEHOLDER |
| 06 BUKTI | Pengadilan tingkat pertama akhirnya menjatuhkan hukuman mati kepada Sambo. | Putusan tingkat pertama | Kartu **HUKUMAN MATI — FERDY SAMBO — PUTUSAN TINGKAT PERTAMA** | VISUALISASI DOKUMEN | kartu kertas muncul saat "hukuman mati" | "hukuman mati" | berlabel bukan salinan resmi |
| 07 PUTUSAN | Namun, putusan itu berubah di tingkat kasasi. Pada 8 Agustus 2023, Mahkamah Agung mengubah hukuman Sambo menjadi penjara seumur hidup. | Kasasi | IdCard arsip Sambo + rantai PN–PT–MA + kartu **SAMBO — SEUMUR HIDUP** | REAL_PHOTO + DATA CARDS | kartu putusan stagger; baris Sambo disorot | "tingkat kasasi" / "seumur hidup" | footage MA: PLACEHOLDER |
| 07 PUTUSAN | Putri dan Kuat masing-masing dihukum 10 tahun, Ricky 8 tahun, sedangkan Eliezer tetap 1 tahun 6 bulan. | Amar kasasi | Kartu PUTRI 10 TAHUN, KUAT 10 TAHUN, RICKY 8 TAHUN, ELIEZER 1 TAHUN 6 BULAN | DATA CARDS | stagger pendek konsisten | "Putri" / "Kuat" / "Ricky" / "Eliezer" | tersedia |
| 07 NAMA YOSUA | Perkara ini juga menyeret enam mantan anak buah Sambo dalam kasus perintangan penyidikan. | Catatan perkara | Kartu **CATATAN PERKARA — 6** + teks perintangan penyidikan | TYPOGRAPHY | kartu masuk lalu memudar | "Perkara ini" | tersedia |
| 07 NAMA YOSUA | Pada akhirnya, di balik semua jabatan, persidangan, dan putusan itu, ada satu orang yang kehilangan nyawanya: Nofriansyah Yosua Hutabarat. Usianya 27 tahun. | Penutup | Portrait arsip Yosua + nama lengkap + **27 TAHUN** | REAL_PHOTO + TYPOGRAPHY | opacity masuk, slow zoom 1.00→1.07, fade to black | "Pada akhirnya" / "Nofriansyah" / "Usianya" | `yosua.jpg` (public domain) |
| SUMBER | Sumber & riset | Sumber | Halaman sumber | TYPOGRAPHY | SourcesScene | — | tersedia |

## 2. Visual continuity

- **Palet:** ink `#0A0D12`, inkDeep `#06080C`, panel `#121821`, paper `#E8E1D2`, paperInk `#1A1712`, ivory `#F4F0E8`, slate `#8993A3`, gold `#D9B44A`, crimson `#D83B4B`.
- **Tipografi:** DM Serif Display untuk headline/nama; Inter untuk body/caption; IBM Plex Mono untuk label, tanggal, kredit, catatan atribusi.
- **Aturan atribusi:** bandingkan label: `KLAIM`, `MENURUT DAKWAAN JAKSA`, `MENURUT PUTUSAN PENGADILAN`, `VERSI AWAL POLISI`, `PUTUSAN TINGKAT PERTAMA`, `KASASI — MAHKAMAH AGUNG`.
- **Aturan label aset:** `FOTO ARSIP`, `ARSIP LOKASI`, `ILUSTRASI CCTV`, `DENAH ABSTRAK — BUKAN DENAH FAKTUAL`, `PETA SKEMATIS — BUKAN SKALA`, `DIAGRAM ABSTRAK — TANPA POSISI ORANG / LINTASAN`, `VISUALISASI TEMUAN — BUKAN FOTO JENAZAH`.
- **Transisi:** `fade-from-black` (prolog); `dip-to-black` (bab); `fade-to-black` (penutup); `spec` (sumber). Tanpa glitch, shake, atau efek thriller.
- **Caption:** per frasa dari `captionChunks`; muncul di `bottom 300px` agar aman dari UI platform.

## 3. Asset manifest

| ID | File / komponen | Jenis | Kredit / lisensi | Scene | Status |
|---|---|---|---|---|---|
| duren-tiga.jpg | `public/assets/photos/duren-tiga/duren-tiga.jpg` | Foto arsip kawasan | Akhmad Fauzi / Wikimedia Commons · CC BY 3.0 | prolog, bab-2 | tersedia, berlabel ARSIP LOKASI |
| magelang.jpg | `public/assets/photos/duren-tiga/magelang.jpg` | Foto arsip lokasi | handy.darklord / Wikimedia Commons · FAL | bab-1 | tersedia, berlabel ARSIP LOKASI |
| putri.jpg | `public/assets/photos/duren-tiga/putri.jpg` | Foto arsip sidang vonis | AntaraTV / Wikimedia Commons · CC BY 3.0 | bab-1 | tersedia, berlabel TERDAKWA |
| sambo.jpg | `public/assets/photos/duren-tiga/sambo.jpg` | Foto arsip | Polda Jawa Tengah / Wikimedia Commons · Public domain | vonis | tersedia, catatan bukan suasana MA |
| yosua.jpg | `public/assets/photos/duren-tiga/yosua.jpg` | Foto arsip resmi | Wikimedia Commons · Public domain | bab-1, sesudahnya | tersedia |
| AbstractHousePlan | `component/graphics.tsx` | SVG ilustrasi | KOREX | prolog | tersedia |
| RouteMap | `component/graphics.tsx` | SVG peta skematis | KOREX | bab-1 | tersedia |
| RoomDiagram | `component/graphics.tsx` | SVG diagram abstrak | KOREX | bab-2 | tersedia |
| CctvDiagram | `component/graphics.tsx` | SVG ikon generik | KOREX | bab-3 | tersedia, berlabel ILUSTRASI CCTV |
| Timeline / kartu data | `component/story-data.ts` + `scenes.tsx` | HTML/SVG data-driven | KOREX | bab-3..vonis | tersedia |

## 4. Placeholder list — footage yang diminta `story.md` tetapi belum tersedia

| Scene | Kebutuhan footage | Perlakuan saat ini | Sebelum publikasi |
|---|---|---|---|
| prolog | Suasana luar kompleks/jalan Jakarta malam; konferensi pers resmi | Foto arsip kawasan berlabel ARSIP LOKASI + denah abstrak | Tambah footage berlisensi bila ada; jangan mengesankan rekaman kejadian |
| bab-1 | Footage Magelang | Foto arsip alun-alun berlabel ARSIP LOKASI | Ganti dengan footage Magelang berlisensi bila tersedia |
| bab-2 | Eksterior/lingkungan Duren Tiga | Foto arsip gerbang kompleks berlabel ARSIP LOKASI | Ganti hanya dengan sumber/tanggal/hak jelas |
| bab-3 | Konferensi pers polisi 11 Juli 2022 | Kartu dokumen berlabel VISUALISASI DOKUMEN + ikon generik | Tambah cuplikan berlisensi; tetap cantumkan tanggal/kredit |
| bab-4 | Konferensi pers Kapolri 9 Agustus, pernyataan Presiden, dokumentasi tim khusus, ekshumasi | Timeline + kartu data | Tambah plate berlisensi; ekshumasi tidak boleh menampilkan jenazah |
| bab-5 | Konferensi pers forensik 22 Agustus, ruang sidang relevan | Kartu angka + dua kolom testimoni + kartu putusan | Tambah footage berlisensi; dilarang foto jenazah/luka |
| vonis | Eksterior/putusan gedung MA | IdCard arsip + kartu putusan | Tambah footage MA berlisensi dengan label lokasi |

## 5. Risk notes

- Semua klaim pada naskah mengikuti `story.md`; klaim pelecehan tetap disebut klaim dan ditutup stempel pengadilan.
- Dakwaan dan temuan pengadilan dipisah di kartu visual yang berbeda.
- Tidak ada rekonstruksi penembakan/pelecehan, aktor, foto jenazah, atau tampilan CCTV fiktif.
- Foto Putri adalah foto sidang vonis; label TERDAKWA dan catatan konteks wajib tetap tampil.
- Foto Sambo adalah arsip; tidak boleh disebut suasana Mahkamah Agung.
- Timing masih word-paced; durasi final menunggu VO.
- `manifest-visual.json` dari pipeline bersama masih memberi `visualType: "custom-illustration"` untuk bab bespoke; `spec-visual.ts` dan `visual-direction.json` sudah menyatakan foto/dokumen/SVG yang sebenarnya. Perbaikan schema itu global dan tidak diubah pada sesi Sambo.

## 6. Remotion implementation notes

- Scene: `component/scenes.tsx` — `HookScene`, `KenaliOrangScene`, `MalamDurenScene`, `VersiResmiScene`, `PenyelidikanScene`, `BuktiSidangScene`, `PutusanAkhirScene`, `NamaYosuaScene`.
- Registri: `component/index.ts` → `src/content/registry.ts` → `src/remotion/scenes.tsx`. Registri lama `adegan-*.tsx` dihapus.
- Ilustrasi SVG terpisah: `component/graphics.tsx` (`AbstractHousePlan`, `RouteMap`, `RoomDiagram`, `CctvDiagram`, `ForensicDiagram`, `ScalesOfJustice`, `CassationPath`, `SixPeopleDiagram`, `MemorialFrame`, `TimelineGlyph`).
- Data-driven: `component/story-data.ts` menyimpan klaim versi awal, timeline 7 titik, angka forensik, catatan forensik, kartu putusan MA, dan catatan perintangan.
- Semua reveal memakai `atWord` (mendukung frasa lintas chunk caption) atau `chunkStarts`.
- Panel, kartu kertas, foto arsip, kartu identitas, dan stempel memakai bingkai sudut, garis aksen, serta label atribusi yang konsisten.
- Ilustrasi SVG dibuat sebagai layer terpisah dari foto dan teks, dengan label non-faktual/non-grafis yang terlihat.
- `CaptionTrack` menampilkan potongan ucapan; safe area bawah 300px.
- Tidak ada render dijalankan pada sesi refactor ini.

## 7. Narrative-Visual Sync Audit (desain, berdasarkan kode)

| Scene | Semantic | Factual | Clarity | Temporal | Sinematik | Total |
|---|---:|---:|---:|---:|---:|---:|
| 01 HOOK | 2 | 2 | 2 | 2 | 2 | 10 |
| 02 KENALI | 2 | 2 | 2 | 2 | 2 | 10 |
| 03 DUREN | 2 | 2 | 2 | 2 | 2 | 10 |
| 04 VERSI | 2 | 2 | 2 | 2 | 2 | 10 |
| 05 PENYELIDIKAN | 2 | 2 | 2 | 2 | 2 | 10 |
| 06 BUKTI | 2 | 2 | 2 | 2 | 2 | 10 |
| 07 PUTUSAN | 2 | 2 | 2 | 2 | 2 | 10 |
| 07 NAMA YOSUA | 2 | 2 | 2 | 2 | 2 | 10 |

Catatan: audit ini berbasis pembacaan kode dan peta beat; belum dicek lewat still/render karena render dilarang.
