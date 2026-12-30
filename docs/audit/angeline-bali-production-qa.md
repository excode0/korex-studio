# Production QA — Engeline Margriet Megawe (editorial-3.0 / dossier)

Tanggal QA: **22 Desember 2026**  
Ruang lingkup: render vertikal `angeline-bali` di `out/korex-angeline-bali.mp4`.

## Ringkasan hasil

| Pemeriksaan | Hasil |
|---|---|
| Naskah kanonis | 5 bab + prolog + vonis + sesudahnya + sumber; 23 sumber |
| Durasi render | **177,600 detik** (5328 frame @30fps) — di bawah batas 180 detik |
| Resolusi | 1080×1920 vertikal |
| Codec | H.264, satu stream video, **tanpa audio** |
| Ukuran file | 36.716.179 byte (36,7 MB) |
| Typecheck | LULUS (`npm run typecheck`) |
| Validasi konten | LULUS — 50 kasus, 342 item aset, 212 foto nyata, 224 sumber, tanpa gradient |
| QC mesin | LULUS — tidak ada peringatan untuk kasus ini; 5 peringatan berasal dari kasus lain |
| Validasi hari | 0 masalah untuk `angeline-bali` |
| Composition | `KorexVertical`, 5328 frame (177,60 detik) |

Bukti `ffprobe` (binary bawaan Remotion):

```json
{
  "codec_name": "h264",
  "codec_type": "video",
  "width": 1080,
  "height": 1920,
  "pix_fmt": "yuvj420p",
  "r_frame_rate": "30/1",
  "avg_frame_rate": "30/1",
  "nb_read_frames": "5328",
  "duration": "177.600000",
  "size": "36716179",
  "bit_rate": "1653881"
}
```

Tidak ada stream audio pada output.

## Pemeriksaan editorial dan fakta

- Naskah mengikuti `chapters.json` kanonis, `docs/audit/angeline-bali-factual-audit.md`, dan
  `docs/audit/angeline-bali-source-register.md`.
- Identitas memakai **Engeline Margriet Megawe**. Media 2015 sering menyebut “Angeline”; naskah
  menjelaskan koreksi nama dan memakai usia **7 tahun**, tiga hari sebelum ulang tahun ke-8.
- Adopsi ditulis sebagai peristiwa **24 Mei 2007** di hadapan notaris Anneke Wibowo, tanpa penetapan
  pengadilan; KPAI menyatakan adopsi tidak sah. Sumber lain menyebut 21 Mei 2007 dan konflik tanggal
  itu dicatat di audit.
- Laporan hilang mengikuti kesaksian Ketut Sutapa: **16 Mei 2015, 19.30 WITA**, hilang sejak sekitar
  15.00. Tanggal resmi surat laporan polisi tidak ditemukan dan tidak diklaim.
- Penemuan **10 Juni 2015** ditulis sebagai 25 hari setelah laporan, di dekat kandang ayam, dengan
  autopsi yang menyimpulkan kekerasan tumpul di kepala. Tidak ada detail luka atau rekonstruksi grafis.
- Perubahan keterangan Agus dan tuduhannya terhadap Margriet tetap berstatus **allegasi**, bukan fakta
  putusan. Naskah memakai “menyatakan” dan menandai bantahan Margriet.
- Amar: Margriet **penjara seumur hidup**; Agus Tay **10 tahun** karena membantu pembunuhan berencana
  dan mengubur jenazah. Tuntutan JPU **12 tahun** untuk Agus ditulis terpisah dari amar dan bukan
  hukuman Margriet.
- Banding Margriet dikuatkan (3 Mei 2016), kasasi ditolak (26 Oktober 2016); publikasi kasasi Agus
  ditolak 25 Februari 2017 dengan pidana 10 tahun tetap.
- Kematian Margriet **6 Desember 2024** ditulis terjadi **di rumah sakit** karena gagal ginjal kronis.
  Ia menjalani pidana di Lapas Perempuan Kelas II A Kerobokan. Label scene `sesudahnya` sudah dikoreksi
  dari `LAPAS PEREMPUAN KEROBOKAN` menjadi `DI RUMAH SAKIT` setelah verifikasi ulang Antara/CNN;
  `dateLabel` menjadi `6 Desember 2024 · Rumah Sakit`.
- Klaim lama yang tidak didukung tidak dipakai: “anak kabur”, `Hamid Hill` sebagai ayah angkat,
  `Augustinus Tay`, hukuman Margriet 12 tahun, perubahan SOP nasional, dan klaim kekerasan seksual.
- Sumber `SRC-NEWS-19` ditambahkan untuk sidang perdana 22 Oktober 2015 dan bantahan Margriet,
  termasuk pemetaan klaim di `chapters.json`.
- Headline bab 3 memakai **“Tubuh itu ada di rumah sendiri.”**, bukan klaim “di dalam rumah”, agar
  tidak melampaui bukti lokasi penemuan.

## Pemeriksaan visual (stills)

Stills QA final dirender ulang dari kode final ke `out/stills-angeline/` pada frame:

| Scene | Frame | File |
|---|---:|---|
| Prolog | 300 | `out/stills-angeline/qa-prolog.png` |
| Bab 1 | 1000 | `out/stills-angeline/qa-bab1.png` |
| Bab 2 | 1700 | `out/stills-angeline/qa-bab2.png` |
| Bab 3 | 2250 | `out/stills-angeline/qa-bab3.png` |
| Bab 4 | 2750 | `out/stills-angeline/qa-bab4.png` |
| Bab 5 | 3300 | `out/stills-angeline/qa-bab5.png` |
| Vonis | 3900 | `out/stills-angeline/qa-vonis.png` |
| Sesudahnya | 4450 | `out/stills-angeline/qa-sesudahnya.png` |

Temuan dan perbaikan yang sudah diterapkan:

- Prolog: foto Sanur senja, label konteks, kredit, dan garis waktu 2007–2024 terbaca tanpa tumpang
  tindih. Tidak ada klaim foto sebagai lokasi kejadian.
- Bab 1: `PaperCard` setinggi 604 px dan foto konteks Denpasar di bawahnya; kartu akta, cap
  `TANPA PENETAPAN PENGADILAN`, serta blok narasi tidak terpotong.
- Bab 3: `PaperCard` dipendekkan ke 560 px, fact strip berada di y=992, headline dua baris tetap
  muat, dan label strip memakai `TANGGAL` alih-alih `HARI KE-25`.
- Bab 4: garis waktu diperpanjang hingga y=720 agar mencapai node terakhir 28 Juni; stempel
  `ALLEGASI — BUKAN FAKTA PUTUSAN` tidak menutupi teks.
- Bab 5: tinggi kartu 712 px; dua docket, label tuntutan 12 tahun, dan catatan vonis 10 tahun muat
  tanpa overlap.
- Vonis: tinggi kartu 620 px; stempel `INKRAH · 29 FEB 2016` berada dalam alur setelah blok Agus;
  strip banding/kasasi di y=1040 dan catatan kasasi Agus di y=1224 tidak bertabrakan.
- Sesudahnya: pita scrim atas 166 px menjaga keterbacaan metadata; subjudul sudah menjadi
  `DI RUMAH SAKIT`; tidak ada teks yang terpotong.
- Semua foto memakai kredit dan lisensi di layar; semua kartu akta/autopsi/dakwaan/amar berlabel
  visualisasi, bukan salinan resmi.

Catatan visual yang tersisa:

- Beberapa scene memiliki ruang gelap kosong di bagian bawah (terutama bab 3, bab 5, dan vonis) sebagai
  ruang napas antara kartu dan blok narasi; tidak ada teks yang terpotong.
- Tidak ada foto korban, terdakwa, rumah, jenazah, atau ruang sidang. Ini batas ketersediaan aset
  berlisensi dan keputusan etis, bukan kekurangan teknis.
- Pemeriksaan still tidak menggantikan penontonan penuh manusia; transisi antarbab belum dinilai
  otomatis.

## Aset foto

Semua foto yang dipakai berada di `public/assets/photos/angeline-bali/` dan diregistrasi di
`dossier/photos.ts` serta `media.manifest.json`:

| File | Kredit | Lisensi | Penggunaan |
|---|---|---|---|
| `sanur-sunset.jpg` | HK Woo / Wikimedia Commons · dipotong | CC BY 3.0 | Prolog, sesudahnya — konteks Sanur |
| `sanur-beach-sunrise.jpg` | Sententiosus / Wikimedia Commons | CC BY-SA 4.0 | Bab 2 — konteks Sanur |
| `denpasar-bajra-sandhi.jpg` | trezy humanoiz / Wikimedia Commons | CC BY 2.0 | Bab 1 — konteks kota Denpasar |

Foto `sanur-sunset.jpg` dipotong 80 px di bagian bawah untuk menghapus cap tanggal; perubahan dicatat
di `media.manifest.json`. Tidak ada aset gagal yang direferensikan oleh kode.

## Perintah reproduksi

Jalankan dari `D:\MR-PROJECT\KOREX\Tools\korex-studio`:

```powershell
npx tsx scripts/build-case-seed.ts angeline-bali
npm run manifests
npm run typecheck
npm run validate
npm run qc
npx tsx scripts/validate-case-days.ts angeline-bali
npx remotion render src/remotion/index.ts KorexVertical out/korex-angeline-bali.mp4 --props=out/props-angeline.json --codec=h264 --crf=18 --log=error
```

Verifikasi teknis:

```powershell
& "node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe" -v error -show_entries format=duration,size,bit_rate:stream=index,codec_type,codec_name,width,height,r_frame_rate,nb_frames,pix_fmt -of json out\korex-angeline-bali.mp4
```

## Batas produksi yang harus diselesaikan sebelum publikasi

1. **Belum ada audio.** Tidak ada VO, musik, sound design, `<Audio>`, atau `lipsync.json`. Seluruh
   timing 177,6 detik adalah estimasi word-paced, bukan hasil pengukuran audio. Output MP4 sepenuhnya
   senyap.
2. **QC mesin bukan jaminan rasa visual.** Stills final sudah diperiksa manual, tetapi pemutaran penuh
   tetap perlu ditonton manusia sebelum rilis.
3. **Hak dan lisensi foto** sudah dicatat. Jangan menambah foto korban, pelaku, rumah, atau sidang
   tanpa hak dan tanpa label konteks yang jelas.
4. **Akses sumber terbatas.** Teks penuh putusan PN/PT/MA dari `putusan3.mahkamahagung.go.id` masih
   403; verifikasi angka dan amar dilakukan lewat indeks, rilis Kejari/PN, dan pemberitaan. Tanggal
   surat laporan polisi resmi dan tanggal pasti akta setelah 24 Mei 2007 belum ditemukan.
5. **`npm run lint` belum terkonfigurasi** (`next lint` masuk prompt interaktif). Tidak dijalankan
   sebagai gate.
6. **Keterbatasan foto:** tidak ada footage peristiwa, CCTV, atau persidangan; kartu dokumen dan garis
   waktu adalah visualisasi, bukan rekaman atau salinan resmi.
