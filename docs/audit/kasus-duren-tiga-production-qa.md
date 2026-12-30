# Production QA — Kasus Duren Tiga (editorial-3.0 / dossier)

Tanggal QA: **22 Desember 2026**  
Ruang lingkup: render vertikal `kasus-duren-tiga-sambo` di `out/korex-sambo-editorial3.mp4`.

## Ringkasan hasil

| Pemeriksaan | Hasil |
|---|---|
| Naskah kanonis | `editorial-3.0`, 7 bab + prolog + vonis + sesudahnya + sumber |
| Durasi render | **167,033 detik** (5011 frame @30fps) — di bawah batas 180 detik |
| Resolusi | 1080×1920 vertikal |
| Codec | H.264, satu stream video, **tanpa audio** |
| Ukuran file | 28.331.285 byte (28,3 MB) |
| Typecheck | LULUS (`npm run typecheck`) |
| Validasi konten | LULUS — 50 kasus, 340 item aset, 212 foto nyata, 205 sumber, tanpa gradient |
| QC mesin | LULUS — tidak ada peringatan untuk kasus ini |
| Validasi hari | 0 masalah untuk `kasus-duren-tiga-sambo` |
| Composition | `KorexVertical`, 5011 frame (167,03 detik) |

Bukti `ffprobe` (binary bawaan Remotion):

```json
{
  "codec_name": "h264",
  "codec_type": "video",
  "width": 1080,
  "height": 1920,
  "r_frame_rate": "30/1",
  "nb_frames": "5011",
  "duration": "167.033333",
  "size": "28331285"
}
```

Tidak ada stream audio pada output.

## Pemeriksaan editorial dan fakta

- Naskah mengikuti `chapters.json` dan audit faktual di `docs/audit/kasus-duren-tiga-factual-audit.md`.
- Klaim pelecehan di Magelang tetap ditulis sebagai klaim Putri dan ditutup dengan status pengadilan:
  “tidak dapat dibuktikan menurut hukum”.
- Frasa versi lama yang tidak terverifikasi, “tujuh lawan lima”, sudah tidak dipakai.
- Temuan forensik ditulis sebagai: lima luka masuk, empat luka keluar, satu peluru bersarang; tidak
  ada tanda penyiksaan; jarak tembak tidak dapat dipastikan.
- Perubahan hukuman mengikuti amar: PN Sambo mati; MA Sambo seumur hidup, Putri 10, Kuat 10,
  Ricky 8, Eliezer 1 tahun 6 bulan dengan cuti bersyarat sejak 4 Agustus 2023.
- Enam mantan anak buah Sambo disebut diadili terpisah karena obstruction; Sambo juga disebut
  terbukti obstruction dalam perkara utama.
- `validate-case-days.ts` sudah diperbaiki untuk membaca rentang lintas bulan seperti
  “27 Juli – 22 Agustus 2022” dan melewati bab `sumber` yang memang tidak punya tanggal peristiwa.
  Hasil untuk kasus ini: **0 masalah**.
- Perlu diketahui: `frames-for.ts` masih menampilkan metadata cue/template lama untuk kasus ini;
  angka total frame dan durasinya tetap benar, tetapi deskripsi cue-nya bukan sumber visual dossier.

## Pemeriksaan visual (stills)

Stills final dirender ke `out/dossier/` pada frame:

| Scene | Frame | File |
|---|---:|---|
| Prolog | 190 | `out/dossier/prolog.png` |
| Bab 1 | 693 | `out/dossier/bab1.png` |
| Bab 2 | 1136 | `out/dossier/bab2.png` |
| Bab 3 | 1568 | `out/dossier/bab3.png` |
| Bab 4 | 2009 | `out/dossier/bab4.png` |
| Bab 5 | 2465 | `out/dossier/bab5.png` |
| Bab 6 | 2917 | `out/dossier/bab6.png` |
| Bab 7 | 3368 | `out/dossier/bab7.png` |
| Vonis | 3850 | `out/dossier/vonis.png` |
| Sesudahnya | 4373 | `out/dossier/sesudahnya.png` |

Temuan dan perbaikan yang sudah diterapkan:

- Prolog: kalimat kedua dan ketiga digeser turun sehingga tidak lagi bertabrakan dengan headline.
- Bab 1: label inset Putri diubah dari `TESTIMONI` menjadi `TERDAKWA` dengan catatan
  “Klaim pelecehan · foto sidang vonis”; foto memang foto sidang vonis, bukan peristiwa Magelang.
- Bab 3: tinggi `PaperCard` dikurangi (772 → 660) dan `MiniTimeline` disusun ulang menjadi tiga kolom
  sejajar; titik dan label sekarang sejajar.
- Bab 4: `QuoteCard` Jokowi dipindahkan ke bawah timeline dan garis timeline dipendekkan sehingga
  tidak lagi menutupi teks `Jokowi: buka apa adanya`.
- Bab 5 dan vonis: tinggi kartu dikurangi (820 → 620 dan 800 → 620) untuk memangkas ruang putih kosong.
- Bab 6: garis timeline dipendekkan agar berhenti di dekat node terakhir; singkatan bulan diseragamkan
  menjadi `AGU`.
- Bab 7: tinggi kedua kartu testimoni dikurangi (186 → 160) agar proporsional.

Catatan visual yang tersisa:

- Beberapa scene memiliki ruang gelap kosong di bagian bawah (terutama Bab 5 dan vonis) sebagai
  ruang napas antara kartu dan blok narasi; tidak ada teks yang terpotong.
- Foto utama Bab 7 adalah foto Putri di sidang vonis, bukan foto testimoni Sambo/Eliezer. Label dan
  catatan di layar menyatakannya secara eksplisit; ini batas ketersediaan foto berlisensi, bukan
  klaim bahwa foto itu adalah adegan testimoni.
- Foto tambahan untuk sidang/tokoh lain gagal diunduh karena Wikimedia membalas 429 saat sesi
  produksi. Tidak ada aset gagal yang direferensikan oleh kode.

## Aset foto

Semua foto yang dipakai berada di `public/assets/photos/duren-tiga/` dan diregistrasi di
`dossier/photos.ts` serta `media.manifest.json`:

| File | Kredit | Lisensi |
|---|---|---|
| `duren-tiga.jpg` | Akhmad Fauzi / Wikimedia Commons | CC BY 3.0 |
| `magelang.jpg` | handy.darklord / Wikimedia Commons | FAL |
| `putri.jpg` | AntaraTV / Wikimedia Commons | CC BY 3.0 |
| `sambo.jpg` | Polda Jawa Tengah / Wikimedia Commons | Public domain |
| `yosua.jpg` | Wikimedia Commons | Public domain |

Kredit tampil di `PhotoPlate`, `InsetCard`, atau `IdCard`. `manifest.json` seed masih menyimpan URL
Wikimedia asal karena validator konten mewajibkan `imageUrl` berawalan `https://`; salinan lokal
adalah aset render yang sebenarnya.

## Perintah reproduksi

Jalankan dari `D:\MR-PROJECT\KOREX\Tools\korex-studio`:

```powershell
npm run typecheck
npm run validate
npm run qc
npx tsx scripts/validate-case-days.ts
npx remotion compositions src/remotion/index.ts
& "node_modules\.bin\remotion.cmd" render src/remotion/index.ts KorexVertical out/korex-sambo-editorial3.mp4 --props=props.example.json
```

Script `npm run render` di `package.json` sudah diubah memakai `--props=props.example.json` agar
tidak terkena parsing JSON inline PowerShell. Render final di atas tetap dijalankan langsung dengan
binary `remotion.cmd` untuk memastikan path output dan menghindari perbedaan shell.

## Batas produksi yang harus diselesaikan sebelum publikasi

1. **Belum ada audio.** Tidak ada VO, musik, sound design, `<Audio>`, atau `lipsync.json`. Seluruh
   timing 167 detik adalah estimasi word-paced, bukan hasil pengukuran audio. Output MP4 sepenuhnya
   senyap.
2. **QC mesin bukan jaminan rasa visual.** Stills sudah diperiksa manual, tetapi pemutaran penuh
   tetap perlu ditonton manusia sebelum rilis.
3. **Hak dan lisensi foto** sudah dicatat; bila menambah foto sidang/tokoh baru, verifikasi lisensi
   dan tampilkan kredit di layar.
4. **`npm run lint` belum terkonfigurasi** (`next lint` masuk prompt interaktif). Tidak dijalankan
   sebagai gate.
5. **Keterbatasan foto:** tidak ada footage peristiwa/CCTV/persidangan; kartu dokumen dan timeline
   adalah visualisasi, bukan rekaman atau salinan resmi.
