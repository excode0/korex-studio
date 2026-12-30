# KOREX

> **Karena Dunia Penuh Cerita.**

Dokumen ini adalah kontrak utama brand, narasi, arah visual, dan produksi channel **KOREX** di project Remotion + Next.js. Semua AI maupun kontributor yang membuat atau mengedit konten KOREX wajib membedakan dengan tegas antara **identitas yang terkunci (Locked)** dan **eksekusi kreatif yang wajib divariasikan (Unlocked)**.

---

## 1. Tentang KOREX

KOREX adalah channel *short storytelling* vertikal yang mengubah fakta menarik dari seluruh dunia menjadi cerita visual yang hangat, bersih, mengejutkan, dan nikmat ditonton.

KOREX bukan daftar trivia yang dibacakan cepat. Setiap fakta dibangun sebagai penemuan singkat yang membuat penonton merasakan tiga hal: **Curiosity** (penasaran), **Discovery** (menemukan perspektif baru), dan **Enjoyment** (nyaman dinikmati).

**Karakter brand:**
- Elegant, bersih, dan tidak berlebihan.
- Curious, hangat, dan menyenangkan (boleh ada rasa kagum atau humor ringan yang pas).
- Modern dan sinematik, namun tetap membumi.
- Cerdas tanpa pernah terdengar seperti guru atau ensiklopedia kaku.

**Cakupan topik:**
- **Fakta Unik:** Hal aneh, kontradiktif, dan tak terduga di sekitar kita.
- **Misteri Dunia:** Fenomena alam dan teka-teki nyata yang jarang dibahas.
- **Sejarah:** Peristiwa, arsip, dan kisah manusia masa lalu.
- **Sains:** Alam, luar angkasa, tubuh manusia, hewan, dan temuan ilmiah.
- **Teknologi:** Inovasi dan benda sehari-hari yang cara kerjanya mengejutkan.
- **Psikologi:** Perilaku manusia dan cara kerja pikiran.
- **Kejadian Nyata:** Kisah nyata dengan sudut pandang yang layak diceritakan.

---

## 2. Kontrak Locked vs Unlocked

### A. Locked (Art Direction — Dilarang Diubah)
AI **tidak boleh** mengubah elemen berikut di konten mana pun:

| Elemen | Ketentuan Tetap |
|---|---|
| Palet resmi | Deep Navy `#1F2E48` (fondasi/teks gelap), Soft Flame Orange `#EA7D5B` (aksen utama), Warm Orange `#F1945A` (variasi hangat/highlight), Warm Cream `#F8E9D5` (kanvas terang/teks di atas navy), Muted Coral `#D17D6B` (kedalaman/variasi). **Hindari warna neon dan saturasi berlebihan.** |
| Karakter visual | Warm Editorial + Elegant Cinematic (rapi, berkelas, manusiawi, visual sesuai karakter topik) |
| Tipografi | Display sans tebal dan bersih, medium untuk subjudul, mono ringan untuk metadata/indeks |
| Caption VO | `KOCaption`: piring/pill navy membulat, teks krem kapital, highlight orange, maksimal 1–2 baris lewat `captionLines()` |
| Isolasi channel | Struktur folder, nama file, aturan aset lokal, dan kontrak pembagian kerja manual |

*(Palet adalah identitas brand, bukan kewajiban mewarnai ulang seluruh objek nyata di foto/footage agar seragam.)*

### B. Unlocked (Wajib Dikreasikan Ulang per Konten & per Scene)
AI **bebas dan wajib bervariasi** di area berikut:

- **Polaritas terang/gelap kanvas:** Latar **tidak wajib** selalu Warm Cream ber-halftone! Konten luar angkasa, laut dalam, malam, atau beat reveal dramatis boleh menggunakan kanvas **Deep Navy `#1F2E48`** penuh dengan aksen Warm Cream & Soft Flame Orange, diselingi beat terang Warm Cream agar ritme visual terasa hidup.
- **Susunan `layout.tsx`:** Tidak ada cetakan baku per scene. Dilarang menyalin layout scene dari konten sebelumnya.
- **Jumlah dan ritme beat:** Sesuaikan dengan kebutuhan cerita—tidak terpaku pada template `prolog → bab → vonis → sesudahnya → sumber`.
- **Komponen `ui.tsx` bersifat opsional:** Stempel bulat `JAWABAN`, label `"Yang perlu diingat"`, angka bab besar di kanan atas, bingkai kartu navy berbayang orange menimpa diagram, maupun `KODiagramShell`/`KOFootagePlate` **tidak wajib** muncul di setiap video/scene.
- **Bebas komposisi:** Full-bleed footage, kolase editorial foto arsip, illustrasi SVG satu layar penuh, perbandingan split-screen, hingga layar bersih untuk typographic punch.

---

## 3. Narasi Short-Form (Conversational Short Storytelling)

Narasi KOREX harus terdengar seperti teman yang cerdas dan seru saat berbagi cerita yang baru ia temukan—santai, mengalir, akurat, dan bebas dramatisasi palsu.

### Aturan Penulisan Wajib
1. **Hook 1–3 detik (≤15 kata):** Potong semua basa-basi pembuka! Mulai langsung dengan kontradiksi tajam, fakta mustahil yang nyata, atau bayangan skala visual yang langsung hidup (*imaginative visual hook* / perbandingan objek nyata). **Hindari** pembuka lambat (*"Lo mungkin sering makan..."*, *"Langit yang kita lihat setiap hari..."*) dan **hindari** pertanyaan literal datar (*"Tahukah kamu kenapa...?"*).
2. **Larangan frasa klise berulang:** Jangan menjadikan `"Ternyata..."`, `"Nah, yang menarik..."`, `"Tapi ada satu hal..."`, atau `"Di sinilah bagian menariknya..."` sebagai jembatan wajib di tiap paragraf. Gunakan alur kalimat alami dan sebab-akibat.
3. **Jangan duplikasi VO di layar:** Hapus kebiasaan menaruh daftar `"Yang perlu diingat"` berdampingan dengan headline, diagram, dan caption VO. Biarkan layar fokus ke **1 ide visual + 1 anchor kata/angka singkat**.
4. **Ritme short-form (durasi maksimal 3 menit):**
   - **0–3 dtk — Hook:** Kontradiksi, skala visual imajinatif, atau anomali konkret.
   - **3–10 dtk — Setup Cepat:** Kenalkan objek dan alasan kenapa logika awam kita meleset.
   - **10–45 dtk — Discovery Beats:** Bangun cerita bertahap, setiap 3–5 detik ada lapisan fakta atau visual baru.
   - **45–60 dtk — Revelation & Echo:** Jawaban inti + 1 perspektif akhir yang membuat penonton senyum, kagum, atau melihat dunia dengan cara berbeda.
   - **Closing bersih:** Berhenti kuat, lalu tutup dengan **scene SUMBER visual di akhir video** berisi daftar rujukan yang jelas dan rapi. Referensi singkat juga tampil sebagai *micro-credit* 1 baris saat fakta muncul, dan daftar lengkapnya di deskripsi video serta `lib/story.md`.

### Contoh Transformasi Hook & Gaya

- **Topik: Pisang vs Stroberi**
  - *Hindari:* "Lo mungkin sering makan pisang dan stroberi. Tapi ternyata, ada sesuatu yang cukup aneh soal dua buah ini."
  - *Gaya KOREX:* "Secara sains, pisang itu sebenarnya berry. Stroberi—meski namanya punya kata berry—justru bukan."

- **Topik: Langit Biru**
  - *Hindari:* "Langit yang kita lihat setiap hari ternyata punya alasan ilmiah kenapa warnanya biru."
  - *Gaya KOREX:* "Cahaya matahari itu aslinya putih tanpa dominasi biru. Warna biru di atas kepala kita muncul karena udara memilih warna mana yang paling brutal dipantulkan."

- **Topik: QR Code**
  - *Hindari:* "Kelihatannya cuma kotak-kotak hitam putih. Tapi ternyata, gambar kecil ini bisa menyimpan berbagai informasi."
  - *Gaya KOREX:* "Tiga kotak di sudut QR Code bukan hiasan. Sobek sepertiga bagian lainnya pun, kamera HP kamu masih bisa membacanya utuh."

### Format Naskah VO (Siap Rekam User)
Karena **VO direkam/dibuat sendiri oleh user**, AI wajib menyiapkan naskah bersih siap baca di `lib/story.md` (dan modul narasi), lengkap dengan:
- Estimasi durasi per beat (patokan ~135–155 kata/menit).
- Tanda jeda ringan (`/` = ±0.3 dtk, `//` = ±0.6 dtk) bila perlu membantu ritme bercerita.
- Panduan pelafalan istilah asing/ilmiah/nama lokasi di catatan terpisah agar tidak masuk ke teks `KOCaption`.
- Durasi frame disimpan parametrik lewat `chapters.json` agar mudah disesuaikan dengan durasi VO final user.

---

## 4. Arah Visual, Compositing & Variasi Ilustrasi

Visual KOREX memadukan **Real Footage, Foto Asli/Arsip, SVG Illustration, Motion Graphics, dan Editorial Typography** dalam satu atmosfer yang hangat dan menyatu. Karakter visual harus mengikuti topiknya: megah untuk luar angkasa, hidup dan organik untuk alam/hewan, taktil dan editorial untuk sejarah.

### A. Prinsip Anti-Repetition (Wajib)
Dalam satu video:
- **Minimal 3 archetype visual berbeda** harus digunakan.
- **Dilarang memakai archetype visual yang sama di 2 beat berurutan.**
- Satu scene hanya boleh membawa **1 fokus visual utama** agar terasa sinematik, lega, dan tidak sesak seperti slide presentasi.
- **Ilustrasi selektif (WAJIB):** Ilustrasi/diagram **tidak wajib** di setiap scene. Banyak beat cukup kuat hanya dengan footage/foto asli + tipografi editorial saja. Diagram hanya dipakai saat ia menjelaskan mekanisme/angka yang tidak dapat disampaikan footage — memaksakan diagram di semua scene membuat video terasa seperti tutorial presentasi, bukan cerita visual yang sinematik.

### B. Library Archetype Visual KOREX
1. **Clean Cinematic Full-Bleed + Typography:** Footage alam/kota/fenomena penuh 100% layar, *slow zoom*, *scrim* navy lembut, dan tipografi bersih.
2. **Real Footage + Anchored SVG Overlay:** Footage sebagai dunia nyata dengan ilustrasi SVG (penampang organ, garis orbit, siluet perbandingan, label anatomi) menempel langsung ke objek di dalam video.
3. **Full SVG Illustrated World (Parallax):** Adegan ilustrasi penuh layar (masa lalu, bawah laut, ruang angkasa, gua/lapisan bumi) dengan layer foreground/midground/background yang bergerak lembut.
4. **Cutaway / Cross-Section Illustration:** Penampang objek secara proporsional (struktur buah, mesin, struktur geologi) langsung di kanvas krem atau navy.
5. **Archival Editorial Collage:** Foto asli/arsip dipotong bersih dengan anotasi tangan/vektor, garis penunjuk orange, *highlight* halus, dan pergerakan kamera editorial.
6. **Scale / Split-Screen Comparison:** Perbandingan dua benda, masa, atau kondisi (misal pisang vs stroberi, ukuran planet, tinggi benda ikonik vs kedalaman alam) berdampingan atau bertumpuk secara proporsional.
7. **Spatial Map / Animated Journey:** Peta minimalis hangat, rute migrasi/ekspedisi, atau linimasa pergerakan yang menuntun mata.
8. **Warm Typographic Punch:** Jeda visual 1–2,5 detik menampilkan 1 fakta/angka/kontradiksi besar di atas kanvas solid Warm Cream atau Deep Navy.

### C. Menyatukan Assets Asli & Ilustrasi (Compositing)
1. **Hapus pemisahan kotak kaku:** Jangan memaksa pola *diagram di atas + footage di bawah*. Satukan keduanya lewat *compositing*, *overlay*, *zoom-blur transition*, *silhouette mask*, atau *borderless split*.
2. **Color grading hangat yang konsisten:** Berikan penyesuaian warna tipis pada foto/footage agar harmonis dengan palet KOREX (misal kontras lembut + bayangan sedikit mengarah ke `#1F2E48` atau kehangatan ringan saat dipasangkan di kanvas `#F8E9D5`).
3. **Revisi Aturan Gradient (Menyelaraskan Panduan Lama):**
   - **DILARANG:** gradasi dekoratif mencolok (teks pelangi/gradasi api lebay, UI tombol gradasi mencolok, efek neon).
   - **DIIZINKAN & DISARANKAN:** *compositing gradient* halus—linear dark/cream scrim untuk keterbacaan teks, radial vignette, *edge feathering* mask agar foto tidak kelihatan seperti stiker persegi, serta *soft atmospheric falloff* tipis memakai Warm Orange `#F1945A` / Deep Navy `#1F2E48` / Warm Cream `#F8E9D5` untuk kedalaman cahaya (mis. matahari, kedalaman air, atau suasana senja).
4. **Unified Grade Layer:** Letakkan satu lapisan pemersatu tipis di **atas seluruh stack** (`Footage + SVG + Graphics`) berupa *subtle paper/film grain* lokal, *vignette* lembut, dan *color wash* sangat tipis agar footage nyata dan ilustrasi SVG terasa dicetak/diproduksi di meja editorial yang sama.
5. **Ritme gerak:** Ganti visual, perbesar fokus kamera, atau masukkan elemen baru setiap 2–4 detik sesuai intonasi cerita.

---

## 5. Pembagian Kerja (AI vs User)

| Tahap | Penanggung Jawab | Keterangan |
|---|---|---|
| Riset fakta, naskah VO & struktur beat | **AI** | Menyimpan di `lib/` (`story.md`, narasi, `chapters.json`, `manifest.json`) |
| Kode scene, SVG, animasi & placeholder | **AI** | Menulis `layout.tsx`, `component/*`, fallback placeholder jika aset belum ada |
| Daftar kebutuhan footage asli | **AI** | Menulis & menjaga `assets/README.txt` berisi daftar lengkap file untuk diunduh |
| **Download footage asli & foto lokal** | **User** | User mengunduh sendiri lalu menaruhnya di `assets/<chapterId>.mp4` atau `assets/photos/` |
| **Perekaman / pembuatan VO** | **User** | AI tidak membuat audio TTS otomatis; timing kode mudah disesuaikan user |
| Cek tipe, validasi & optional preview still | **AI** | `npm run typecheck`, `npm run validate`, dan spot-check `remotion still` bila diperlukan |
| **Render video final** | **User** | User menjalankan render final sendiri |

---

## 6. Struktur Produksi (Isolasi Channel — Tetap)

```text
src/content/korex/
  README.md                  panduan & kontrak channel (dokumen ini)
  theme.ts                   palet Warm Editorial + preset art direction
  ui.tsx                     UI kit & helper opsional khas KOREX
  assets/                    aset bersama level channel (mis. texture/grain lokal)
  {id-konten}/
    layout.tsx               susunan scene bebas-variasi khas KOREX (ekspor makeScenes)
    component/               scenes, svg-animation, narasi, footage, index
    assets/
      README.txt             DAFTAR WAJIB footage yang akan didownload user
      photos/                foto lokal konten (diimpor lewat src/lib/asset-url.ts)
      <chapterId>.mp4        footage asli (nama file mengikuti ID di chapters.json)
    lib/                     manifest.json, chapters.json, narasi, visual, story.md
```

### Komponen `ui.tsx` (Toolkit Opsional)
Komponen existing tetap dipertahankan agar konten lama tidak rusak: `KOBg`, `KOMeta`, `KOKicker`, `KOHeadline`, `KOChips`, `KOText`, `KODiagramShell`, `KOCaption`, `KOFootagePlaceholder`, `KOReveal`, `KOFootagePlate`.

> **Catatan:** Untuk konten baru, `KOBg` tidak harus dipakai sebagai kanvas krem seragam di setiap scene, dan `KODiagramShell`/`KOFootagePlate` bersifat opsional. Helper compositing seperti `KOUnifiedGrade` dapat ditambahkan di `ui.tsx` tanpa menghapus ekspor lama.

---

## 7. Aturan Aset, Placeholder & `assets/README.txt`

1. **Hanya aset lokal:** Semua foto dan footage diambil dari `{id-konten}/assets/` dan foto diimpor dari `assets/photos/` melalui `src/lib/asset-url.ts`. **Dilarang** menautkan URL eksternal.
2. **Standar Placeholder Footage (Saat File Belum Ada):**
   - Jika `<chapterId>.mp4` atau foto lokal belum tersedia di `assets/`, komponen footage (`KOFootagePlate` atau wrapper media full-bleed) **tidak boleh error/blank**, dan harus otomatis menampilkan **placeholder bergaya KOREX** (harmonis dengan polaritas scene—navy atau krem) dengan **ukuran, posisi, rasio, dan compositing yang identik** dengan footage finalnya.
   - Placeholder minimal memuat: nama file target (`<chapterId>.mp4`), orientasi/rasio slot, deskripsi 1 baris adegan, dan label mono `SLOT FOOTAGE — BELUM TERSEDIA`.
   - Begitu file ditaruh di `assets/`, placeholder otomatis tergantikan tanpa mengubah `layout.tsx` atau animasi SVG.
   - Slot footage bisa berupa **video** (klip asli yang dipotong user sesuai durasi slot) maupun **gambar/foto** konteks — jangan terpaku pada gambar diam saja; bila adegan menuntut gerak, utamakan video.
3. **Format Wajib `{id-konten}/assets/README.txt`:**
   Setiap membuat atau mengubah konten, AI wajib mengisi/memperbarui `assets/README.txt` dengan daftar konkret footage yang perlu diunduh user:

```text
DAFTAR FOOTAGE — {slug-konten}
Taruh file MP4 di folder ini dengan nama persis sesuai kolom File.
Setelah file ditambahkan, jalankan: npm run footage:check

[ ] File       : hook.mp4 (atau sesuai <chapterId> di chapters.json)
    Slot/Posisi: Full-bleed background 9:16 (1080x1920), 0–3.5 dtk
    Durasi min : 4 detik
    Deskripsi  : Aerial view lubang biru laut / fenomena alam dramatis, slow zoom
    Kata kunci : "aerial ocean sinkhole blue", "deep blue ocean drone vertical"
    Alternatif : Foto beresolusi tinggi di assets/photos/ (jika video belum ada)

[ ] File       : beat-2.mp4
    Slot/Posisi: Full-bleed + SVG overlay 9:16, 12–20 dtk
    Durasi min : 8 detik
    Deskripsi  : Penyelam turun ke perairan dalam dengan sinar cahaya dari atas
    Kata kunci : "scuba diver underwater light beams deep"
    Alternatif : —
```

4. **Verifikasi slot footage:** Setelah user menaruh file ke `assets/`, jalankan `npm run footage:check`.
5. **Konten lama:** ID `chapterId` lama (`prolog`, `bab-1`, `vonis`, `sesudahnya`) tetap didukung penuh. Untuk konten baru, `chapterId` boleh mengikuti penamaan beat (`hook`, `setup`, `fakta-1`, `reveal`, `closing`, dll.) selama konsisten antara `chapters.json`, `assets/README.txt`, dan nama file `.mp4`.

---

## 8. Validasi (Sebelum Diserahkan ke User)

AI tidak menjalankan render video penuh. Sebelum menyerahkan hasil kerja, pastikan lulus pengecekan berikut:

```bash
npm run typecheck
npm run validate
npx remotion still src/remotion/index.ts KorexVertical out/check/cek.png --frame=960 --props='{"slug":"great-blue-hole"}'
```
*(Ganti `slug` dan `--frame` sesuai konten yang dikerjakan; gunakan ID komposisi yang terdaftar di `src/remotion/index.ts`—saat ini `KorexVertical`.)*

---

*KOREX — Karena Dunia Penuh Cerita.*
