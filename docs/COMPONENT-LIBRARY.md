# Pustaka Komponen Ilustrasi korex

Lokasi komponen umum: `src/remotion/art/components/`.
Lokasi adegan khusus konten: `src/content/{kategori}/{id-konten}/adegan-*.tsx`.

## Kontrak umum semua komponen
Setiap komponen adalah SVG murni (tanpa `useCurrentFrame`). Adegan induk mengirim angka
eksplisit dari `{ p, f }` miliknya sendiri, sehingga animasi deterministik dan bisa diuji per frame.

| Prop | Arti |
|---|---|
| `x`, `y` | koordinat jangkar komponen di ruang adegan 1080×1920 |
| `scale` (alias lama `s`) | skala seragam |
| `rotate` | rotasi derajat di sekitar jangkar |
| `flip` | cermin horizontal |
| `opacity` | transparansi 0..1 |
| nilai animasi | angka 0..1 / fase / derajat (mis. `walk`, `doorOpen`, `recoil`, `flash`, `pop`, `lit`) |

Tidak ada posisi global yang di-hardcode di dalam komponen selain bentuk lokalnya.
Komponen bisa diletakkan di dalam gedung, ruangan, kendaraan, atau panggung mana pun.

## Daftar komponen (`components/index.ts`)
| Berkas | Komponen | Props animasi utama | Jangkar (0,0) |
|---|---|---|---|
| `figure-default.tsx` | `Figure` | `pose` (idle/point/up/sit/aim/guard), `variant` (man/woman/officer/civilian), `walk`, `bob`, `armReach`, `headTurn`, `rotate`, `flip` | telapak kaki |
| `pistol.tsx` | `Pistol`, `MuzzleFlash` | `recoil`, `flash`, `flip`, `rotate` | gagang pistol |
| `stamp.tsx` | `Stamp` | `pop`, `opacity`, `rotate`, `scale` | pusat stempel |
| `speech-bubble.tsx` | `SpeechBubble` | `scale`, `opacity`, `tail` (left/right/down/none) | pusat balon |
| `car-sedan.tsx` | `CarSedan` | `wheelAngle`, `headlight`, `flip`, `rotate` | tanah di tengah mobil |
| `house-exterior.tsx` | `HouseExterior` | `doorOpen`, `windowGlow`, `entryLights`, `lampFlicker`, `moon` | tanah di tengah rumah |
| `room-interior.tsx` | `RoomInterior` | `lampOn`, `artFrame`, `flips`, `floorY` | kiri-atas kanvas ruangan |
| `gavel.tsx` | `Gavel` (+ `gavelSwing`) | `rotate`, `impact` | ujung bawah gagang |
| `cctv-monitor.tsx` | `CctvMonitor` (+ `recBlink`) | `recOn`, `glitch`, `signalLost`, `dvrSwap`, `timestamp` | kiri-atas monitor |
| `candle.tsx` | `Candle` | `lit`, `flicker`, `height` | dasar lilin |
| `exhibit-card.tsx` | `ExhibitCard` | `appear`, `struck`, `marker`, `rotate` | tengah kartu |
| `stage-shell.tsx` | `StageShell` | `floorY`, `bg`, `floorColor` | kiri-atas kanvas |
| `shared.ts` | `seg`, `lerp`, `spike`, `SceneAnim`, `Placement` | — | — |

Contoh kombinasi: `Figure` (di dalam ruangan) + `RoomInterior` + `Pistol` + `SpeechBubble` + `Stamp`
dipakai di `adegan-perintah.tsx`; `HouseExterior` + `Figure` + `MuzzleFlash` + `Stamp` di
`adegan-prolog.tsx`; `CctvMonitor` + `Stamp` di `adegan-cctv.tsx`.

## Struktur konten (acuan: Kasus Duren Tiga)
```
src/content/kriminal/kasus-duren-tiga-sambo/
  manifest.json          data kanonik kasus (CaseSeed)
  manifest-narasi.json   bab, narasi, timing, chunk caption
  manifest-visual.json   spec direktur, komposisi, cue, registry aset
  spec-visual.ts         SceneSpec bespoke per bab (sumber manifest-visual)
  index.ts               registry bab -> komponen adegan
  adegan-prolog.tsx
  adegan-magelang.tsx
  adegan-perintah.tsx
  adegan-skenario.tsx
  adegan-versi-polisi.tsx
  adegan-kejanggalan.tsx
  adegan-tekanan.tsx
  adegan-autopsi.tsx
  adegan-cctv.tsx
  adegan-terbongkar.tsx
  adegan-jatuh.tsx
  adegan-sidang.tsx
  adegan-vonis-awal.tsx
  adegan-vonis.tsx
  adegan-sesudahnya.tsx
```
Konten generik tetap memakai `manifest.json` + `manifest-narasi.json` + `manifest-visual.json`
dan ilustrasi umum `NoirArt` (10 jenis) dengan keluarga komposisi dari `src/lib/layout.ts`.

## Menambah konten bespoke baru
1. Buat folder `src/content/{kategori}/{id-konten}/`, isi `manifest.json`.
2. Tulis `adegan-*.tsx` memakai komponen dari `src/remotion/art/components`.
3. Tulis `spec-visual.ts` dan `index.ts` (registry bab → adegan).
4. Daftarkan di `src/content/registry.ts` (`CONTENT_SCENES`, `BESPOKE_SPECS`).
5. Daftarkan manifest di `src/content/index.ts` (atau jadikan skrip generator).
6. Jalankan `npm run manifests`, `npm run validate`, `npm run qa:visual`.
