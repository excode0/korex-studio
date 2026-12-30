# AI Visual Director — spesifikasi (brief §6)

Implementasi: `src/lib/director.ts` (`SceneSpec`, `genericSpec`, `getSceneSpec`) +
`src/lib/layout.ts` (tabel tata letak per keluarga komposisi). Spec bespoke per konten tinggal di
folder konten: `src/content/kriminal/kasus-duren-tiga-sambo/spec-visual.ts`, diekspor ke
`manifest-visual.json` dan didaftarkan di `src/content/registry.ts`.

Alur keputusan:
```
NARASI (lines JSON) → buildChapters() → getSceneSpec() → SceneSpec eksplisit
→ LAYOUTS[spec.composition] → ArtStage + HeadBlock + CueLayer + CaptionBar
→ manifest per bab (docs/manifests/<slug>.json)
```
Renderer tidak menggambar JSX/SVG dari narasi mentah. Ia hanya membaca `SceneSpec` dan `LAYOUTS`.

Setiap `SceneSpec` wajib berisi:
- `objective` — tujuan scene dalam satu kalimat naratif.
- `subject`, `action`, `emotion` — subjek visual, aksi utama, intensi emosional.
- `medium` — `custom-illustration-bespoke` / `motion-graphic` / `real-photography-moments` / `typography`.
- `composition` — salah satu dari 9 keluarga (lihat `VISUAL-DESIGN-SYSTEM.md`).
- `camera` — `static` / `slow-push` / `pan`.
- `motionEvents` — event visual bernama yang terikat narasi.
- `transitionIn`, `transitionOut` — `hard-cut` / `dip-to-black` / `fade-from-black` / `fade-to-black`.

## Status kejujuran
- **Kasus Duren Tiga (acuan kriminal)**: 15 bab punya spec bespoke tulis-tangan (`bespoke: true`),
satu berkas adegan per bab di `src/content/kriminal/kasus-duren-tiga-sambo/adegan-*.tsx`.
- **49 kasus lain**: `genericSpec` memilih keluarga dari jenis art (`ART_COMPOSITION`), headline, dan
  kehadiran foto. Spec ini sah dan dipakai renderer, tetapi tetap ditandai `bespoke: false` di manifest;
  bukan spec bespoke per bab.
- Validasi otomatis (`scripts/visual-qa.ts`) gagal bila ada bab dengan spec tidak lengkap, komposisi tak
  terdaftar, transisi tak valid, atau stage keluar kanvas/menabrak zona headline.

## Manifest per bab (contoh field)
```json
"director": {
  "objective": "…", "subject": "…", "action": "…", "emotion": "…",
  "composition": "split-evidence", "camera": "static",
  "medium": "custom-illustration-bespoke",
  "motionEvents": ["…"], "transitionIn": "dip-to-black", "transitionOut": "hard-cut"
}
```
