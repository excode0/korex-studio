# Fact-Check Report — Kasus Duren Tiga: 32 Hari Cerita yang Runtuh

Versi: **editorial-6.0-story** — naskah kanonis mengikuti `src/content/kriminal/kasus-duren-tiga-sambo/story.md` (7 scene, target ±180 detik).
Tanggal audit: 2026-12-22 (refactor sesi ini). Belum ada VO/audio final dan tidak ada render.

## Ringkasan editorial

- Naskah mengikuti `story.md` terbaru tanpa menambah fakta dari versi lama.
- Setiap klaim hukum memakai atribusi eksplisit: versi awal/kata "katanya" (hook), **KLAIM** (pengakuan Putri), **MENURUT DAKWAAN JAKSA**, **MENURUT PUTUSAN PENGADILAN**, **VERSI AWAL POLISI — 11 JULI 2022**, **KETERANGAN ELIEZER BERUBAH — 6 AGUSTUS**, pernyataan Kapolri 9 Agustus, temuan tim forensik 22 Agustus, dua keterangan di persidangan, putusan tingkat pertama, dan kasasi MA.
- Klaim pelecehan ditutup dengan status hukum: **tidak dapat dibuktikan menurut hukum** (stempel visual).
- Kontradiksi "tidak ada baku tembak" diletakkan sebagai pernyataan resmi Kapolri, bukan sebagai kesimpulan pengadilan.
- Tidak ada adegan rekonstruksi penembakan atau dugaan pelecehan; tidak ada aktor, foto jenazah, luka, atau tampilan CCTV fiktif.

## Hasil verifikasi naskah

| No | Elemen | Status | Catatan |
|---|---|---|---|
| 1 | Identitas korban, usia 27, ajudan keluarga Sambo | Sesuai | `SRC-COURT-01`, `SRC-COURT-02` |
| 2 | Magelang sebelum kejadian | Sesuai | Disebut sebagai kronologi, tanpa detail klaim |
| 3 | Klaim pelecehan dan status hukumnya | Sesuai + berlabel | Stempel TIDAK DAPAT DIBUKTIKAN MENURUT HUKUM |
| 4 | Urutan peristiwa 8 Juli 2022 | Sesuai + dipisah | Dakwaan jaksa dan temuan pengadilan dua kartu berbeda |
| 5 | Versi awal polisi 11 Juli | Sesuai + berlabel | Kartu VERSI AWAL POLISI |
| 6 | Penggantian DVR CCTV 9 Juli | Sesuai + berlabel | Fakta yang dinyatakan dalam putusan pengadilan |
| 7 | Tujuh titik 12 Juli–9 Agustus | Sesuai | Timeline data-driven |
| 8 | Temuan forensik 5/4/1 | Sesuai + berlabel | VISUALISASI TEMUAN — BUKAN FOTO JENAZAH |
| 9 | Dua keterangan Sambo vs Eliezer | Sesuai | Dua kolom setara |
| 10 | Putusan tingkat pertama vs kasasi MA 8 Agustus 2023 | Sesuai + dipisah | Dua scene/kartu berbeda |
| 11 | Catatan enam mantan anak buah Sambo | Sesuai | Tanpa nama perwira tambahan |
| 12 | Nama dan usia Yosua di penutup | Sesuai | Foto arsip berlisensi |

## Visual & media

- Aset lokal: 4 foto berlisensi + 1 foto arsip resmi Yosua; semua berlabel kredit/lisensi.
- Ilustrasi SVG: denah abstrak (prolog), peta skematis Magelang–Jakarta (bab-1), diagram ruang abstrak (bab-2), ikon CCTV/DVR generik (bab-3).
- Footage yang diminta `story.md` tetapi belum tersedia dicatat sebagai placeholder di `media.manifest.json` dan `visual-script.md`: konferensi pers 11 Juli, pernyataan Kapolri/Presiden, tim khusus, ekshumasi, konferensi pers forensik, ruang sidang, eksterior/putusan MA.
- Tidak ada aset yang dikarang, tidak ada footage CCTV palsu, tidak ada foto jenazah.

## Catatan teks & timing

- VO disalin persis dari `story.md`. Scene 07 dipecah di batas kalimat menjadi `vonis` (putusan kasasi) dan `sesudahnya` (catatan + penutup) mengikuti schema pipeline `vonis` + `sesudahnya`.
- Durasi manifest saat ini 5602 frame / 186,7 detik termasuk `sumber` 20,1 detik; timing masih estimated-word-paced, finalisasi setelah VO.
- Tidak ada perubahan pada konten lain.

## Kesimpulan

Tidak ada klaim yang bertentangan dengan `story.md`. Atribusi hukum dan label visual sudah memadai untuk publikasi, dengan syarat placeholder footage dan VO final diselesaikan sebelum produksi akhir.
