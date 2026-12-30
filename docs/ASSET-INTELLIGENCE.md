# Asset Intelligence (brief §7)

Implementasi: `buildAssetRegistry()` + `buildCaseManifest()` di `src/lib/manifest.ts`,
`CueLayer`/`PhotoMoment` di `src/remotion/scenes.tsx`, dan validasi di `scripts/visual-qa.ts` + `scripts/qc.ts`.
Manifest kini tinggal di folder konten: `src/content/kriminal/{id-konten}/manifest.json`,
`manifest-narasi.json`, `manifest-visual.json` (registry aset per konten di `assets`).

## Registry
Setiap aset (tokoh/tempat/bukti) memiliki entri di manifest kasus:
`id`, `category`, `subject`, `relevance`, `imageUrl`, `sourceUrl`, `credit`, `license`,
`verification` (`verified` | `placeholder-missing`), `aspectRatio`.

Ekspor gabungan: `docs/manifests/assets.json` (340 entri; 212 verified, 128 placeholder) +
`src/content/kriminal/<slug>/manifest-visual.json` per konten.

## Aturan yang ditegakkan
- Aset berfoto **wajib** punya `imageUrl` https, `credit`, dan `license`; jika tidak → QA gagal.
- Aset tanpa foto berstatus `placeholder-missing` dan tidak boleh punya `imageUrl`.
- Path lokal (`/assets/...`) divalidasi keberadaannya di `public/`.
- **Foto nyata** muncul full-screen sebagai momen sinkron narasi, dengan bilah identitas, kredit, dan lisensi.
- **Placeholder** muncul sebagai **kartu identitas ringkas** di atas caption — tidak menutupi ilustrasi dan
  selalu berlabel `ILUSTRASI` + "Foto arsip berlisensi belum tersedia — kartu ini bukan fotografi."
- Setiap stage seni memberi label media: `ILUSTRASI REKONSTRUKSI · BUKAN FOTOGRAFI`,
  `VISUALISASI TEKNIS · BUKAN FOTOGRAFI`, `PLATE ARSIP`, `TAMPILAN LAYAR`, dll.
- Tidak ada aset diunduh atau dikarang oleh pipeline; URL tetap milik sumber aslinya.

## Batas
- 128 aset masih placeholder (164 kemunculan cue tokoh). Ini terlihat di manifest dan kartu, tidak disembunyikan.
- Relevansi foto berasal dari data riset (label/caption/sumber); verifikasi visual manusia atas setiap foto
  tetap disarankan sebelum publikasi.
