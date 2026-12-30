# Factual Audit — Kasus Duren Tiga (kasus-duren-tiga-sambo)

Dokumen Phase 1 menurut PROMP.md Part 3. Sumber auditan: `src/content/kriminal/kasus-duren-tiga-sambo/manifest.json`
(seed: `milestones` + `premiumChapters` + `verdict` + `aftermath` + `sources`) dan turunannya
(`manifest-narasi.json` hasil `scripts/export-manifests.ts`). Riset dilakukan ke dokumen pengadilan
primer (Direktori Putusan MA) dan pemberitaan kredibel — URL persis di
`docs/audit/kasus-duren-tiga-source-register.md`.

## Legenda

- **Klasifikasi**: `COURT` putusan pengadilan · `DAKWAAN` tuduhan jaksa · `TESTIMONI` keterangan saksi/terdakwa
  di persidangan · `OFFICIAL` pernyataan resmi institusi · `MEDIA` pemberitaan kredibel · `UNVERIFIED`.
- **Status**: `VERIFIED` (dokumen primer / banyak sumber kredibel) · `PARTIALLY` (inti benar, detail meleset) ·
  `INCORRECT` (salah) · `UNVERIFIED` (tidak ditemukan dasar) · `DRAMATIZED` (dialog adegan, bukan kutipan dokumen).

## Ringkasan temuan terbesar

1. **Hari kalender vonis & sesudahnya salah** (lihat §2): tertulis 220, seharusnya 396 dst.
2. **Tanggal pembentukan Tim Khusus salah**: narasi bab-6 menyebut 18 Juli 2022; faktanya diumumkan
   Kapolri **12 Juli 2022**. 18 Juli adalah tanggal Sambo **dinonaktifkan sementara**.
3. **Kronologi Eliezer terkompresi**: tersangka 3 Agu ≠ "memilih membuka" — perubahan keterangan
   terjadi 6 Agu, pengajuan JC ke LPSK 8 Agu, JC diterima LPSK 15 Agu 2022.
4. **"Tujuh orang diadili karena merintangi penyidikan" ambigu**: yang diadili terpisah adalah **6**
   mantan anak buah; Sambo diadili atas obstruction (ITE) di dalam perkara utama.
5. **"CCTV disebut rusak dua minggu" tidak terverifikasi** — DVR justru diganti keesokan harinya (9 Juli).
6. **Dialog dramatisasi** di bab-2 ("Ia mengangkat tangan: ada apa ini?" / "KAU TEMBAK! CEPAT!")
   bukan kutipan dokumen; harus selalu dibingkai atribusi dakwaan/kesaksian (sebagian sudah: "Menurut dakwaan").

---

## 1. Audit klaim per bab

### Prolog — hook & metadata

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Tewas di rumah jenderal. Kata polisi: baku tembak. Butuh 32 hari untuk membuktikan itu bohong." | Tepat secara substansi: insiden 8 Jul 2022; versi baku tembak diumumkan 11 Jul; Kapolri menyatakan tidak ada tembak-menembak 9 Agu 2022 → 32 hari kalender setelah 8 Jul. Kata "polisi" sebaiknya Karo Penmas Brigjen Ahmad Ramadhan (11 Jul). | OFFICIAL → COURT | CNN/Detik 11 Jul 2022; Detik/BBC 9 Agu 2022 | VERIFIED | Hook valid; pertahankan, pertajam atribusi pembicara bila ruang cukup. | Pertahankan; opsional sebut nama pejabat. |
| `statusNote`: "Eliezer … jalani cuti bersyarat sejak 4 Agu 2023" | Benar: cuti bersyarat (CB) mulai 4 Agu 2023 s/d 31 Jan 2024 berdasar Permenkumham 7/2022 Ps.114; status berubah menjadi klien pemasyarakatan. Bukan "bebas murni"; masa pidana 1,5 thn dihitung sejak penangkapan/pengadilan, bukan sejak vonis Feb 2023. | OFFICIAL (Ditjenpas) | Antara 9 Agu 2023; CNN 8 Agu 2023; Detik 9 Agu 2023 | VERIFIED | Metadata benar — jangan "diperbaiki" menjadi 2024. | Pertahankan; tulis "cuti bersyarat (bukan bebas murni)". |

### Bab 1 — Magelang (7–8 Juli 2022)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Sehari sebelumnya, di Magelang." (rombongan di Magelang 7 Jul) | Dakwaan & putusan: rombongan keluarga di Magelang 7 Jul 2022; Putri mengaku dilecehkan Yosua di kamar lantai 2 rumah Magelang sore itu. | DAKWAAN + TESTIMONI → dinilai COURT | Putusan PN 796/Pid.B/2022 (pertimbangan motif); Republika 22 Feb 2023 | VERIFIED | Tetap; jangan tampilkan peristiwa kamar sebagai fakta visual — klaim, bukan adegan terbukti. | Pertahankan narasi; visual tetap pada klaim berlabel (sudah pilot). |
| "Menurut Putri Candrawathi, Yosua melecehkannya. Pengadilan tidak menemukan bukti klaim itu." | Majelis PN (13 Feb 2023): **motif kekerasan seksual tidak dapat dibuktikan menurut hukum**; majelis tidak memperoleh keyakinan cukup; tidak ada bukti pendukung valid (tak ada visum/DNA); pertimbangan relasi kuasa (Perma 3/2017). Motif yang dinilai majelis: sakit hati Putri atas sikap/perbuatan Yosua. Frasa narasi "tidak menemukan bukti" = penyederhanaan yang aman. | COURT | CNN 13 Feb 2023; Detik 13 Feb 2023; Tirto 13 Feb 2023; Hukumonline 13 Feb 2023 | VERIFIED | Inti benar. Rewrite: "tidak dapat dibuktikan menurut hukum" lebih presisi daripada "tidak menemukan bukti". | Koreksi diksi pada rewrite Phase 2. |
| "Esoknya rombongan pulang ke Jakarta. Yosua ikut." | Rombongan kembali ke Jakarta 8 Jul 2022; Yosua ikut dalam rombongan (satu mobil dengan Putri — justru dipakai majelis sebagai pertimbangan perilaku). | DAKWAAN/TESTIMONI | Putusan PN 796 pertimbangan motif; RM.id 13 Feb 2023 | VERIFIED | Benar; detail satu mobil layak disebut di rewrite sebagai penalaran hakim. | Pertahankan. |

### Bab 2 — Perintah (8 Juli 2022 ±17.00)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Menurut dakwaan, Yosua dipanggil masuk. Ia mengangkat tangan: ada apa ini?" | Garis besar sesuai dakwaan/keterangan Eliezer di persidangan: Yosua dipanggil ke ruang tamu rumah dinas, Eliezer menembaknya atas perintah. **Dialog & gestur ("mengangkat tangan: ada apa ini?") adalah dramatisasi**, bukan kutipan terdokumentasi. Versi awal polisi justru menempatkan adegan di tangga/lantai 2 — bertentangan. | DAKWAAN + TESTIMONI; dialog DRAMATIZED | Dakwaan JPU (pemberitaan Detik/CNN Okt 2022); putusan PN 796 | PARTIALLY | Wajib selalu dibingkai "menurut dakwaan/kesaksian Eliezer"; jangan visualkan dialog sebagai rekaman fakta. | Rewrite: ganti dialog langsung dengan parafrase teratribusi. |
| "Sambo berteriak pada Eliezer: kau tembak. Cepat!" | Sesuai konstruksi dakwaan & keterangan Eliezer (perintah tembak di ruang tamu, Sambo di dekatnya). Bukan kutipan verbatim dokumen. Senjata yang dipakai Eliezer menurut Kapolri (9 Agu) adalah **senjata Brigadir RR (Ricky)**, bukan senjata dinas Eliezer — adegan sekarang benar tidak menyebut pemilik senjata. | DAKWAAN + TESTIMONI; dialog DRAMATIZED | Kapolri 9 Agu 2022 (Detik/Hukumonline); putusan PN 796 | PARTIALLY | Framing atribusi wajib dipertahankan; visual tetap diberi label "MENURUT DAKWAAN" (sudah ada). | Pertahankan framing; rewrite parafrase. |
| "Yosua rebah. Ia tidak bangun lagi." | Kematian Yosua akibat tembakan di ruang tamu rumah dinas Duren Tiga ±17.00 WIB — **court-established** (5 terdakwa terbukti turut serta pembunuhan berencana). | COURT | Putusan PN 796; MA 813 K/Pid/2023 | VERIFIED | Aman sebagai fakta. | Pertahankan. |

### Bab 3 — Skenario

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Lalu Sambo menembakkan senjata Yosua ke dinding, agar tampak ada baku tembak." | Kapolri 9 Agu 2022: Sambo menembakkan pistol milik Brigadir J ke dinding berkali-kali untuk membuat kesan tembak-menembak. Diperkuat di persidangan & putusan (termasuk dakwaan ITE obstruction karena DVR). Eksekutor menembak Yosua memakai senjata RR. | OFFICIAL (Timsus) → COURT | Detik 9 Agu 2022; Hukumonline 9 Agu 2022; CNN 10 Agu 2022 | VERIFIED | Fakta kuat; tambahkan atribusi sumber (pernyataan Kapolri/putusan) di rewrite. | Pertahankan + atribusi. |
| "Rumah itu berubah jadi panggung sandiwara." / "Para ajudan diminta menceritakan hal yang sama." | Metafora editorial penulis untuk rekayasa skenario + pengarahan keterangan palsu (didukung dakwaan & kesaksian persidangan: Sambo mengatur kronologi dan meminta keterangan disamakan). Bukan kutipan. | Editorial atas dasar DAKWAAN/TESTIMONI | Putusan PN 796 | PARTIALLY | Metafora boleh sebagai gaya, jangan dibaca sebagai kutipan peristiwa. | Pertahankan sebagai narasi penulis; hindari kesan verbatim. |

### Bab 4 — Versi resmi (11 Juli 2022)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Tiga hari kemudian polisi akhirnya bicara: katanya Yosua melecehkan istri jenderal lalu menembak lebih dulu. Eliezer hanya membalas. Kasus selesai." | Konferensi pers Karo Penmas **Brigjen Ahmad Ramadhan, Senin 11 Juli 2022**: Brigadir J masuk kamar pribadi, melecehkan + menodongkan pistol ke istri Sambo; Eliezer dari lantai 2 bertanya "ada apa bang?", dibalas tembakan; J menembak 7× (melenceng), E membalas 5× dan J tewas; Sambo sedang PCR test di luar rumah, ditelepon istri; kasus ditangani Polres Jaksel. "Kasus selesai" adalah kesan publik saat itu (belum ada tersangka). | OFFICIAL | CNN 11–12 Jul 2022; Detik 11–12 Jul 2022; IDN Times 12 Jul 2022 | VERIFIED | Tambahkan detail 7 vs 5 tembakan sebagai penanda versi lama yang kelak runtuh (kontras investigatif kuat). | Pertahankan; rewrite perjelas pembicara & angka tembakan. |

### Bab 5 — Kejanggalan

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Kabar kematian baru keluar setelah tiga hari." | Benar: kejadian 8 Jul sore; polisi baru merilis 11 Jul (3 hari). | MEDIA/OFFICIAL | Detik 4 Agu 2022; CNN 11 Jul 2022 | VERIFIED | Tetap. | Pertahankan. |
| "CCTV rumah itu disebut rusak dua minggu." | **Tidak ditemukan dasar "dua minggu".** Fakta pengadilan: DVR pos keamanan **diganti 9 Juli 2022 ±18.00–20.00** oleh Irfan Widyanto + teknisi Afung atas perintah berjenjang dari Sambo (via Hendra → Agus → Irfan); DVR di rumah Kasat Reskrim Ridwan Soplanit juga diambil; salinan rekaman 8 Jul 16.00–18.00 dibuat Baiquni 12 Jul 20.30 di rumah dinas, diserahkan ke Chuck 13 Jul 02.00. DVR berisi rekaman Yosua masih hidup saat Sambo tiba ±17.12 (8 Jul). | COURT (putusan obstruction 804 & 806/Pid.Sus/2022; PN 796) | PDF Direktori Putusan MA; Liputan6 19 Okt 2022; Merdeka kronologi | INCORRECT (durasi) / inti diganti-benar | Klaim "rusak dua minggu" mengaburkan fakta yang lebih kuat: DVR diganti **sehari setelah kejadian**. | **Hapus "dua minggu"; ganti dengan kronologi 9→12 Juli di atas.** |
| "Luka di jenazah Yosua, menurut keluarga, tak cocok dengan baku tembak." | Keluarga (Januari/Rosti Simanjuntak) menemukan luka sayat, jari terputus/rusak, memar — disampaikan ke publik & menjadi dasar permintaan autopsi ulang. Atribusi "menurut keluarga" dalam narasi sudah benar. | TESTIMONI KELUARGA / MEDIA | CNN 11 Jul 2022 (keluarga ungkap luka sayat); CNN autopsi ulang 22 Agu 2022 | VERIFIED | Pertahankan atribusi; hasil forensik final di bab-7. | Pertahankan. |
| "Keluarga pun melapor." | Keluarga melapor ke Bareskrim (dugaan pembunuhan berencana) — dilaporkan kuasa hukum 18 Jul 2022. | MEDIA/OFFICIAL | Tempo 17 Jul 2022 (laporan 18 Jul) | VERIFIED | Boleh dipertegas tanggal 18 Juli di rewrite. | Pertahankan. |

### Bab 6 — Tekanan publik & institusi

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Presiden meminta kasus dibuka seterang-terangnya." | Jokowi bersuara berulang: 12 Jul 2022 (Subang: "proses hukum harus dilakukan"), 13 Jul (Istana, redaksi media: "tuntaskan, jangan ditutupi, terbuka"), **21 Jul 2022 Pulau Rinca: "usut tuntas, buka apa adanya, jangan ada yang ditutup-tutupi, transparan"**, 9 Agu 2022 (Kalbar). Frasa persis "buka apa adanya" (21 Jul). | OFFICIAL | Setneg.go.id 21 Jul 2022; Kompas/CNN/Detik 21 Jul 2022; Tirto 9 Agu 2022 | VERIFIED | Benar substansi; rewrite cantumkan 21 Juli + kutipan resmi. | Pertahankan + tanggal/kutipan. |
| "Komnas HAM dan Kompolnas turun tangan." | Kapolri menyampaikan koordinasi dengan Kompolnas & Komnas HAM (12 Jul). **Komnas HAM bekerja mandiri** (bukan anggota tim khusus Polri) sesuai UU 39/1999; tim Komnas HAM ke Jambi 16 Jul. Kompolnas dilibatkan sebagai pengawas eksternal. | OFFICIAL | Detik 12 Jul 2022; CNN 14 Jul 2022; Kompas.id 18 Jul 2022 | VERIFIED (dengan nuansa) | Jangan tulis Komnas HAM "masuk tim khusus Polri". | Rewrite: "Komnas HAM menyelidiki secara independen; Kompolnas dilibatkan sebagai pengawas." |
| "18 Juli, Kapolri membentuk Tim Khusus." | **SALAH TANGGAL.** Tim khusus (dipimpin Wakapolri Gatot Eddy Pramono) **diumumkan Kapolri 12 Juli 2022**. 18 Juli 2022 Kapolri mengumumkan **penonaktifan sementara Sambo** sebagai Kadiv Propam. | OFFICIAL | Detik 12 Jul 2022; CNN 12 Jul 2022; Ombudsman 19 Jul 2022; Kompas.id 18 Jul 2022 | **INCORRECT** | Kesalahan tanggal pada klaim institusional sentral. | **Koreksi: Tim Khusus 12 Juli; 18 Juli Sambo dinonaktifkan.** |

### Bab 7 — Autopsi ulang

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "27 Juli. Makam Yosua di Jambi dibongkar untuk autopsi ulang." | Ekshumasi & autopsi ulang 27 Jul 2022 di RSUD Sungai Bahar, Muaro Jambi oleh tim gabungan PDFI atas permintaan keluarga. | OFFICIAL/MEDIA | CNN 22 Agu 2022; Kontan 22 Agu 2022; Detik 22 Agu 2022 | VERIFIED | Tetap. | Pertahankan. |
| "Diumumkan 22 Agustus: hanya luka tembak, tanpa tanda penyiksaan." | Pengumuman tim forensik gabungan (Ade Firmansyah Sugiharto) 22 Agu 2022 di Bareskrim: hanya luka kekerasan senjata api; **5 luka masuk, 4 luka keluar**, satu peluru bersarang di tulang belakang; dua luka fatal (kepala & dada); jarak tembak & jumlah penembak **tidak dapat dipastikan** dari autopsi ulang. "Tanpa tanda penyiksaan" = penyederhanaan yang dapat diterima, lebih presisi: "tidak ditemukan luka lain selain luka senjata api". | OFFICIAL (tim forensik) | Tribratanews Polri 22 Agu 2022; CNN 22–23 Agu 2022; Kompas 22 Agu 2022 | VERIFIED | Tambahkan angka 5/4 & batasan forensik di rewrite — justru memperkuat kredibilitas. | Pertahankan + detail. |

### Bab 8 — Jejak dihapus (CCTV/DVR)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Rekaman CCTV Duren Tiga diambil, disalin, lalu diganti." | Urutan pengadilan: **diganti dulu (9 Jul)**, disalin kemudian (12 Jul). DVR pos keamanan (2 unit + 1 di rumah Ridwan) diambil/diganti Irfan+Afunk; Chuq menyimpan; Baiquni meng-copy rekaman 8 Jul 16.00–18.00 ke flashdisk/laptop Surface 12 Jul 20.30 di rumah dinas atas perintah Sambo via Chuck. | COURT | Putusan PN 804 & 806/Pid.Sus/2022 (PDF MA); CNN 19 Okt 2022; Merdeka kronologi | PARTIALLY (urutan terbalik) | Urutan bukan soal sepele — ini membuktikan penghilangan mendahului "penyelidikan". | Rewrite: "diganti 9 Juli, disalin 12 Juli". |
| "Isi ponsel dihapus." | Obstruction mencakup penghapusan data elektronik (DVR & salinan); penghapusan isi ponsel para/objek terkait adalah bagian dakwaan obstruction — rumuskan hati-hati sebagai "data elektronik dihapus/dipindahkan tanpa hak" sesuai pasal ITE yang dipakai majelis (Ps. 48 jo 32 & Ps. 49 jo 33 UU ITE). | COURT | Putusan obstruction PN Jaksel Feb 2023 (Detik/CNN) | PARTIALLY | Umumkan sebagai temuan pengadilan, bukan tuduhan bebas. | Kualifikasi dengan atribusi putusan. |
| "Puluhan polisi diperiksa karena diduga merusak jejak." | Irsus/Timsus memeriksa belasan–puluhan personel atas pelanggaran prosedur TKP/CCTV (angka bergerak 25→31 dalam liputan awal Agu 2022; 35 diduga pelanggaran etik disebut 19 Agu). Puluhan personel kemudian disidang etik; 6 di-PTDH (termasuk Sambo dalam daftar berbeda). | OFFICIAL/MEDIA | Hukumonline 9 Agu 2022 (25→31); Tribratanews 19 Agu 2022 (35) | PARTIALLY | "Puluhan" aman sebagai orde besaran; jangan pakai angka pasti tanpa tanggal. | Pertahankan kualitatif atau cantumkan rentang+tanggal. |
| "Perkaranya dikenal sebagai perintangan penyidikan." | Perkara obstruction diputus Feb 2023 (lihat §3); Sambo sendiri juga terbukti obstruction ITE dalam perkara utama (ditegaskan kembali kualifikasinya di kasasi). | COURT | Putusan 804/806; MA 813 K/Pid/2023 | VERIFIED | Tetap. | Pertahankan. |

### Bab 9 — Terbongkar (3–9 Agustus 2022)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "3 Agustus. Eliezer, 24 tahun, jadi tersangka — dan memilih membuka apa yang sebenarnya terjadi." | **Dua peristiwa berbeda digabung.** 3 Agu 2022 (malam): Bharada E **ditetapkan tersangka** (Ps. 338). **6 Agu 2022**: ia menyatakan mencabut/mengubah keterangan, menulis keterangan tertulis (disumpah, BAP lanjutan), dan meminta perlindungan + mengajukan diri sebagai JC. **8 Agu**: permohonan JC resmi ke LPSK. **15 Agu 2022**: LPSK menerima JC. Umur Eliezer 24 tahun pada Agu 2022 — konsisten. | OFFICIAL (Bareskrim/Kapolri paparan DPR) + LPSK | Detik 3–6 Agu 2022; Tempo 15 Agu 2022; Katadata 8 Agu 2022; Bisnis 15 Agu 2022 | PARTIALLY | Kompresi tanggal merusak presisi titik-balik cerita. | **Pisahkan: 3 Agu tersangka → 6 Agu ubah keterangan → 8 Agu ajukan JC.** |
| "9 Agustus. Kapolri: tidak ada tembak-menembak." | Konferensi pers 9 Agu 2022: "tidak ditemukan fakta peristiwa tembak-menembak seperti yang dilaporkan"; penembakan J oleh RE atas perintah FS; Sambo menembakkan senjata J ke dinding. | OFFICIAL | Detik 9 Agu 2022; Tribratanews 9 Agu 2022; BBC Indonesia 9 Agu 2022 | VERIFIED | Kutipan parafrase akurat. | Pertahankan. |
| "Ferdy Sambo jadi tersangka." | Ditetapkan tersangka ke-4 pada konferensi pers yang sama, 9 Agu 2022 (pasca gelar perkara). | OFFICIAL | Tribratanews 9 Agu 2022; Hukumonline 9 Agu 2022 | VERIFIED | Tetap. | Pertahankan. |

### Bab 10 — Jatuh (Agustus 2022)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Ricky Rizal dan Kuat Ma'ruf menyusul jadi tersangka." | Keduanya ditetapkan tersangka **7 Agu 2022** (setelah pengakuan tertulis Eliezer 6 Agu); Ricky langsung ditahan; Kuat berupaya melarikan diri dan ditangkap. | OFFICIAL | Tribratanews 10 Agu 2022; Detik 24 Agu 2022; iNews 19 Agu 2022 | VERIFIED | Tambahkan tanggal 7 Agu di rewrite. | Pertahankan + tanggal. |
| "19 Agustus, giliran Putri Candrawathi." | Putri ditetapkan tersangka 19 Agu 2022 setelah gelar perkara (Irwasum Agung Budi Maryoto; Dirtipidum Andi Rian). | OFFICIAL | Detik/iNews/Bisnis 19 Agu 2022; Tribratanews 19 Agu 2022 | VERIFIED | Tetap. | Pertahankan. |
| "Dalam 16 hari, lima orang berstatus tersangka." | 3 Agu (Eliezer) → 19 Agu (Putri) = 16 hari kalender; lima tersangka pembunuhan berencana. | Turunan tanggal OFFICIAL | Lihat baris di atas | VERIFIED | Hitungan benar. | Pertahankan. |
| "25 Agustus, sidang etik memecat Ferdy Sambo dari Polri." | KKEP 25 Agu 2022 (tertutup, berlangsung hingga dini hari 26 Agu): PTDH + penempatan khusus 40 hari; Sambo mengajukan banding etik (banding ditolak kemudian — PTDH final). | OFFICIAL (KKEP/Polri) | Kompas 25–26 Agu 2022; Detik 25 Agu 2022; Antara 25 Agu 2022 | VERIFIED | Tetap; "memecat" = PTDH, sebutkan istilahnya. | Pertahankan + istilah PTDH. |

### Bab 11 — Sidang (17 Oktober 2022)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Sambo membantah memerintahkan pembunuhan. Eliezer menyatakan sebaliknya." | Konsisten dengan persidangan (Sambo menyangkal memerintahkan; Eliezer menyatakan diperintah). Keduanya **TESTIMONI yang bertentangan**, bukan fakta berdiri sendiri — narasi sekarang sudah membingkainya sebagai dua versi. | TESTIMONI | Pemberitaan sidang PN Jaksel Okt 2022–Feb 2023 | VERIFIED | Jangan condongkan narator ke salah satu versi; putusan yang menyelesaikan. | Pertahankan struktur dua versi. |
| "Eliezer memperjuangkan status justice collaborator." | LPSK menerima JC 15 Agu 2022; majelis PN kemudian **menetapkan Eliezer sebagai saksi pelaku yang bekerja sama** dalam amar (pertimbangan meringankan). | OFFICIAL (LPSK) → COURT | Tempo/Bisnis 15 Agu 2022; Detik vonis 15 Feb 2023 | VERIFIED | Tetap; status final ditentukan hakim — sebutkan di vonis. | Pertahankan. |
| "Jaksa menuntut Sambo seumur hidup." | Benar (tuntutan 17 Jan 2023). Tak lengkap tanpa tuntutan lain: Putri 8 thn, Kuat 8 thn, Ricky 8 thn, Eliezer 12 thn. | DAKWAAN/TUNTUTAN JPU | Detik 15 Feb 2023; Kompas 16 Feb 2023 | VERIFIED (parsial) | Rewrite bab-12 wajib cantumkan kelima tuntutan agar ultra-petita terbaca. | Lengkapi di rewrite. |

### Bab 12 — Vonis awal (13–15 Februari 2023)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Hakim memvonis Sambo hukuman mati. Putri 20 tahun. Kuat 15. Ricky 13." | PN Jaksel: Sambo **mati** & Putri **20 thn** (13 Feb 2023); Kuat **15 thn** & Ricky **13 thn** (14 Feb 2023). Perkara 796/Pid.B/2022/PN Jkt.Sel. Semua **ultra petita** (melebihi tuntutan). Sambo juga terbukti obstruction ITE (Ps. 49 jo 33 UU 19/2016). | COURT | Detik 13–15 Feb 2023; Kompas timeline; Antara rekap; CNN ultra-petita | VERIFIED | Tanggal per terdakwa berbeda-beda (13 vs 14 Feb) — presisi bagus untuk rewrite. | Pertahankan + tanggal per-terdakwa. |
| "Eliezer hanya 1 tahun 6 bulan — jauh di bawah tuntutan 12 tahun." | Vonis 15 Feb 2023; majelis mengabulkan status JC sebagai pertimbangan meringankan utama. Eliezer **tidak banding**; jaksa juga tidak banding atas vonisnya (dikomentari PT DKI 12 Apr 2023) → inkrah lebih dulu dari terdakwa lain. | COURT | Kompas 15–16 Feb 2023; Detik 15 Feb 2023 | VERIFIED | Tetap; tambahkan status JC ditetapkan hakim. | Pertahankan. |
| "Tapi banding belum selesai." | PT DKI menguatkan keempat vonis lain (antara lain putusan 53/Pid/2023/PT DKI 12 Apr 2023 untuk Sambo); semua kasasi 8 Agu 2023. | COURT | MA 813 K/Pid/2023 (riwayat); Antara 8 Agu 2023 | VERIFIED | Tetap sebagai jembatan ke kasasi. | Pertahankan. |

### Vonis — Kasasi MA (8 Agustus 2023)

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "8 Agustus 2023. Mahkamah Agung mengubah putusan: Sambo dari mati menjadi seumur hidup." | MA 813 K/Pid/2023 (8 Agu 2023): kasasi jaksa & Sambo **ditolak**, pidana **diperbaiki** menjadi seumur hidup + kualifikasi ditambah obstruction ITE ("tanpa hak melakukan tindakan yang berakibat sistem elektronik tidak bekerja sebagaimana mestinya"). Dissenting opinion 2 hakim (Jupriyadi, Desnayeti) mempertahankan mati. | COURT (primer) | Direktori Putusan MA 813 K/Pid/2023; CNN/Detik/Kompas 8 Agu 2023 | VERIFIED | Detail disenting & kualifikasi ITE layak masuk rewrite (menutup subplot CCTV secara hukum). | Pertahankan + tambah nomor perkara & disenting. |
| "Putri 10 tahun. Kuat 10. Ricky 8." | Putri 816 K/Pid/2023: 20→**10 thn**; Ricky 814: 13→**8 thn**; Kuat 815: 15→**10 thn**. Semua "tolak kasasi dengan perbaikan pidana". | COURT | CNN/Detik/Bisnis/Antara 8 Agu 2023 | VERIFIED | Tetap. | Pertahankan. |
| "Banding mereka sebelumnya ditolak." | PT DKI menguatkan vonis PN untuk keempatnya (Sambo 12 Apr 2023, dkk. sekira Apr–Mei 2023) sebelum mereka kasasi (Mei 2023). | COURT | MA 813 (riwayat); Antara 8 Agu 2023 | VERIFIED | Tetap. | Pertahankan. |
| "Eliezer tetap 1 tahun 6 bulan, dan menjalani cuti bersyarat sejak 4 Agustus 2023." | Vonis Eliezer inkrah sejak Feb 2023 (tak ada banding dari kedua pihak); ia **cuti bersyarat 4 Agu 2023 s/d 31 Jan 2024** (Permenkumham 7/2022 Ps. 114), status klien pemasyarakatan. **Klaim ini benar** — audit awal sempat mencurigai 2024, sumber resmi Ditjenpas mengonfirmasi 2023. | COURT + OFFICIAL (Ditjenpas) | Antara/Republika/CNN/Detik 8–9 Agu 2023 | VERIFIED | Jangan diubah ke 2024. Sebutkan "cuti bersyarat (bukan bebas murni)". | Pertahankan. |

### Sesudahnya

| Klaim asli | Koreksi / catatan | Klasifikasi | Sumber | Status | Implikasi editorial | Aksi |
|---|---|---|---|---|---|---|
| "Sidang etik 22 Februari 2023: Eliezer tetap polisi dengan demosi satu tahun." | KKEP 22 Feb 2023: sanksi etika tercela + demosi/mutasi 1 tahun; **dipertahankan** sebagai personel Polri (pertimbangan: JC, permintaan & pemberian maaf keluarga, usia muda, kejujuran, relasi komando). Eliezer menerima, tidak banding. | OFFICIAL (KKEP) | CNN 22 Feb 2023; Hukumonline 22 Feb 2023; Detik 22 Feb 2023 | VERIFIED | Tetap. | Pertahankan. |
| "Tujuh orang diadili karena merintangi penyidikan, termasuk soal rekaman CCTV." | **Ambigu.** Yang diadili dalam perkara obstruction terpisah (PN Jaksel, vonis 23–27 Feb 2023) adalah **6** mantan anak buah: Arif Rachman Arifin 10 bln, Irfan Widyanto 10 bln, Baiquni Wibowo 1 thn, Chuck Putranto 1 thn, Agus Nurpatria 2 thn, Hendra Kurniawan 3 thn (banding PT DKI 10 Mei 2023 menguatkan Agus & Hendra). Sambo terpisah terbukti obstruction ITE dalam perkara utama — total **7 orang** memang pernah diadili atas obstruction terkait CCTV, tetapi bukan "tujuh orang diadili" dalam satu perkara. | COURT | Detik 23–27 Feb 2023 rekap vonis 6 terdakwa; CNN 10 Mei 2023; putusan 804/806 | PARTIALLY | Angka 7 tanpa penjelasan menyesatkan. | **Rewrite: "Enam mantan anak buah Sambo diadili terpisah karena merintangi penyidikan lewat DVR CCTV; Sambo sendiri juga terbukti obstruction dalam perkara utama."** |
| "Namanya Nofriansyah Yosua Hutabarat, 27 tahun. Status hukum dapat berubah — cek putusan resmi." | Nama & usia benar (27 tahun). Disclaimer status hukum sudah tidak diperlukan pasca-inkrah kasasi; lebih tepat tanggal verifikasi produksi (lihat §2 catatan metadata). | COURT | Putusan PN/MA | VERIFIED | Perbarui disclaimer menjadi tanggal verifikasi audit. | Perbarui di Phase 2. |

---

## 2. Audit kronologi & nomor hari (programatis)

Metode: `scripts/validate-case-days.ts` — mem-parse tanggal dari `dateLabel` tiap bab dan menghitung
`differenceInCalendarDays(tanggal, eraStart=2022-07-08)`, dibandingkan dengan field `day`.
Keluaran sesi audit ini (dijalankan ulang apa adanya):

```
prolog       day=0    8 Juli 2022 – 8 Agustus 2023   OK (rentang 0..396)
bab-1        day=-1   7 Juli 2022 · Magelang         OK
bab-2        day=0    8 Juli 2022 · ±17.00           OK
bab-3        day=0    Sesaat setelahnya              TANPA-TANGGAL
bab-4        day=3    11 Juli 2022                   OK
bab-5        day=4    9 – 18 Juli 2022               MISMATCH (seharusnya 1 atau 10)
bab-6        day=10   Pertengahan Juli 2022          TANPA-TANGGAL
bab-7        day=19   27 Juli 2022 · Jambi           OK
bab-8        day=23   Juli – Agustus 2022            TANPA-TANGGAL
bab-9        day=32   3 – 9 Agustus 2022             OK (rentang 26..32)
bab-10       day=48   Agustus 2022                   TANPA-TANGGAL
bab-11       day=101  17 Oktober 2022                OK
bab-12       day=220  13 – 15 Februari 2023          OK (rentang 220..222)
vonis        day=220  Menurut putusan pengadilan     TANPA-TANGGAL  ← SALAH: seharusnya 396
sesudahnya   day=220  Kabar terkini                  TANPA-TANGGAL  ← SALAH (warisan)
sumber       day=220  Cek sebelum membagikan         TANPA-TANGGAL  ← warisan, harus tanggal produksi
TOTAL bermasalah/tidak terverifikasi: 8
```

**Akar masalah:** `src/lib/story.ts:255,262` — bab `vonis` dan `sesudahnya` tidak punya tanggal/day sendiri di seed;
kodenya mewarisi `day` bab kronologi terakhir (`chrono.at(-1)?.day ?? 0` = 220 dari bab-12). HUD "HARI KE-N 220"
pada bab vonis/sesudahnya/sumber dengan demikian **salah secara kalender** (8 Agu 2023 = hari ke-396).
Bab tanpa tanggal eksplisit (bab-3 relatif, bab-6/8/10 label bulan) memakai day titik-tengah/peristiwa-akhir
yang masuk akal tetapi tidak terdokumentasi — konvensi ini harus dieksplisitkan di skema baru (Phase 2/10 PROMP):
setiap bab wajib `eventDate` ISO, `day` diturunkan programatis, label tanpa tanggal dilarang.

**Rekomendasi tindakan (Phase 2):** tambahkan `eventDate` per bab di seed; turunkan `day` di `story.ts`;
bab vonis = 2023-08-08 (396); sesudahnya pisahkan per peristiwa (etik Eliezer 2023-02-22 = 229;
obstruction Feb–Mei 2023 perlu bab sendiri atau label rentang); bab sumber memakai tanggal verifikasi produksi.

## 3. Masalah sumber di data lama

`manifest.json > sources` hanya memuat 5 entri dan tiga di antaranya URL generik beranda
(`https://www.kompas.com/`, `https://kumparan.com/`, `https://news.detik.com/`,
`https://www.antaranews.com/`) — tidak tertelusur ke artikel yang dimaksud. Satu-satunya URL spesifik adalah
halaman Wikipedia EN, yang menurut PROMP Part 2.3 tidak boleh menjadi sumber primer klaim penting.
Register pengganti yang tertelusur ada di `docs/audit/kasus-duren-tiga-source-register.md`.

## 4. Catatan cakupan audit ini

- Terverifikasi penuh via dokumen primer/berita kredibel: seluruh kronologi 7 Jul 2022 – 8 Agu 2023,
  vonis semua tingkat, etik, obstruction, autopsi, JC, cuti bersyarat.
- **Belum diverifikasi ke dokumen primer** (perlu unduh PDF putusan penuh bila rewrite memerlukannya):
  pertimbangan lengkap putusan PN 796 (motif sakit-hati, peran tiap terdakwa), putusan banding PT DKI,
  dan tanggal persis pengumuman banding tiap terdakwa selain Sambo/Ricky/Putri/Kuat (Mei 2023).
- Klaim yang **dihapus dari naskah lama** pada rewrite nanti: "CCTV disebut rusak dua minggu",
  tanggal Tim Khusus 18 Juli, kompresi 3→6 Agustus, dan hitungan "tujuh orang diadili" tanpa kualifikasi.
