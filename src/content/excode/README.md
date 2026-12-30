# EXCODE

**Technology • Explained • Simply.**

Dokumen ini adalah kontrak utama brand, narasi, arah visual, dan produksi channel **EXCODE** di project Remotion + Next.js. Semua AI maupun kontributor yang membuat atau mengedit konten EXCODE wajib membedakan dengan tegas antara **identitas yang terkunci (Locked)** dan **eksekusi kreatif yang wajib divariasikan (Unlocked)**.

---

## 1. Tentang EXCODE

EXCODE adalah channel **Technology Storytelling** format short-form vertikal yang membongkar cerita di balik teknologi secara sinematik, tajam, dan mudah dicerna.

Bukan sekadar membacakan berita atau definisi teknis. Setiap video mengajak penonton merasakan mekanisme, keputusan, atau konsekuensi tersembunyi di balik teknologi yang mereka pakai setiap hari.

**Karakter brand:**
- Modern, bersih, minimalis, dan teknis tanpa kaku.
- Cerdas, tajam, dan tidak menggurui.
- Dramatis karena kekuatan fakta dan skala, bukan karena lebay.
- Mengutamakan kejelasan mekanisme daripada jargon kosong.

**Fokus konten:**
- AI dan teknologi masa depan.
- Software, aplikasi, algoritma, dan platform digital.
- Programming dan ilmu komputer.
- Hardware, gadget, dan semikonduktor.
- Internet, jaringan, dan cybersecurity.
- Sejarah, inovasi, dan cerita di balik perusahaan teknologi.

---

## 2. Kontrak Locked vs Unlocked

### A. Locked (Art Direction — Dilarang Diubah)
AI **tidak boleh** mengubah elemen berikut di konten mana pun:

| Elemen | Ketentuan Tetap |
|---|---|
| Palet resmi | Crimson Red `#E51B2B` (primary/penekanan), Near Black `#09090B` (background utama), Charcoal `#18181B` (surface), Off White `#F5F5F5` (teks), Electric Blue `#278BFF` (khusus data, sinyal, telemetry, atau highlight teknis) |
| Karakter visual | Clean, bold, cinematic tech-documentary (minimalis, kontras tinggi, hierarki tajam) |
| Tipografi | Display sans tebal untuk headline/anchor, monospace untuk metadata/kode/label teknis |
| Caption VO | `EXCaption`: blok charcoal rata kiri dengan prompt `>` crimson, maksimal 1–2 baris lewat `captionLines()` |
| Isolasi channel | Struktur folder, nama file, aturan aset lokal, dan kontrak pembagian kerja manual |

### B. Unlocked (Wajib Dikreasikan Ulang per Konten & per Scene)
AI **bebas dan wajib bervariasi** di area berikut:

- **Susunan `layout.tsx`:** Tidak ada cetakan baku untuk urutan atau posisi elemen. Dilarang menyalin layout scene yang sama persis dari konten sebelumnya.
- **Jumlah dan ritme scene/beat:** Tidak terpaku pada urutan kaku `prolog → bab → kesimpulan → sesudahnya → sumber`. Sesuaikan jumlah beat dengan kebutuhan cerita.
- **Proporsi dan posisi media:** Footage boleh *full-bleed* 100% layar, *split-screen* vertikal/diagonal, *inset* asimetris, atau latar berlapis—tidak harus pita yang melebar ke kanan.
- **Penggunaan komponen `ui.tsx`:** Komponen di `ui.tsx` adalah **toolkit opsional**, bukan kerangka wajib. AI boleh merender `<OffthreadVideo>`, `<Img>`, dan `<svg>` langsung ke kanvas penuh tanpa `EXFootagePlate` atau `EXDiagramShell`.
- **Ornamen teknis:** Angka bab raksasa di latar, daftar "Poin kunci", rasio diagram 2:1, dan grid teknis **tidak wajib** muncul di setiap scene. Gunakan hanya bila relevan dengan fungsi informasi.

---

## 3. Narasi Short-Form (Reels / Shorts / TikTok)

Narasi EXCODE menggunakan bahasa Indonesia natural, padat, dan aktif—seperti engineer yang sedang bercerita hal paling mengejutkan ke temannya, bukan guru yang membacakan slide atau AI yang merangkum artikel.

### Aturan Penulisan Wajib
1. **Hook 1–3 detik (≤15 kata):** Langsung masuk ke fakta kontradiktif, angka konkret, atau perbandingan skala yang mudah dibayangkan. **Hindari** pembuka lambat atau pertanyaan literal datar (*"Pernah kepikiran...?"*, *"Tahukah kamu...?"*, *"Apa itu DNS?"*).
2. **Jangan duplikasi VO di layar:** Dilarang menaruh blok daftar "Poin kunci" bersamaan dengan caption VO dan teks panjang. Biarkan VO bercerita; layar cukup menampilkan **1 anchor visual/keyword/angka singkat** plus caption VO 1–2 baris.
3. **Eskalasi kausal, bukan daftar definisi:** Gunakan penghubung sebab-akibat (*"Masalahnya..."*, *"Begitu data masuk..."*, *"Akibatnya..."*). Hindari frasa pengisi klise yang berulang (*"Ternyata..."*, *"Nah, yang menarik..."*, *"Jadi pada dasarnya..."*).
4. **Analogi konkret + akurasi teknis:** Sederhanakan mekanisme rumit lewat analogi fisik yang langsung kebayang tanpa memelintir fakta.
5. **Struktur ritme fleksibel (durasi maksimal 3 menit):**
   - **0–3 dtk — Hook:** Klaim tajam, kontradiksi, atau skala imajinatif.
   - **3–10 dtk — Stakes / Tension:** Kenapa hal ini krusial atau terasa mustahil.
   - **10–45 dtk — Mechanism Escalation:** Bongkar cara kerja/kronologi per beat pendek (tiap 3–5 detik ada perkembangan informasi atau perubahan visual).
   - **45–60 dtk — Reveal & Payoff:** Inti mekanisme atau dampak mengejutkan yang membekas.
   - **Closing tajam:** Berhenti saat insight masih tinggi (atau buat kalimat akhir menyambung natural ke hook), lalu tutup dengan **scene SUMBER visual di akhir video** yang menampilkan daftar referensi secara jelas. Sumber juga tampil sebagai *micro-credit* 1 baris kecil di layar saat klaim muncul, dan daftar lengkapnya di deskripsi video serta `lib/story.md`.

### Contoh Transformasi Hook & Gaya

- **Topik: DNS**
  - *Hindari:* "DNS adalah sistem yang menerjemahkan nama domain menjadi alamat IP." / "Pernah kepikiran bagaimana browser tahu harus membuka server yang mana...?"
  - *Gaya EXCODE:* "Komputer sebenarnya buta nama `google.com`. Tanpa satu buku telepon raksasa tersembunyi ini, internet berhenti total."

- **Topik: CPU**
  - *Hindari:* "CPU merupakan komponen komputer yang bertugas memproses instruksi."
  - *Gaya EXCODE:* "Bayangkan satu ruangan yang harus mengambil miliaran keputusan benar-salah setiap detik tanpa boleh salah urutan. Itulah CPU di saku kamu."

- **Topik: Nokia**
  - *Hindari:* "Nokia mengalami penurunan karena gagal mengikuti perkembangan smartphone."
  - *Gaya EXCODE:* "Tahun 2007, empat dari sepuluh ponsel di dunia adalah Nokia. Lima tahun kemudian, raksasa itu nyaris tak tersisa—bukan karena kalah kuat, tapi kalah arah."

### Format Naskah VO (Siap Rekam User)
Karena **VO direkam/dibuat sendiri oleh user**, AI wajib menyiapkan naskah yang bersih dan siap dibaca di `lib/story.md` (dan modul narasi), lengkap dengan:
- Estimasi durasi per beat (patokan ~135–155 kata/menit).
- Tanda jeda ringan (`/` = jeda singkat ±0.3 dtk, `//` = jeda dramatis ±0.6 dtk) bila dibutuhkan.
- Panduan pelafalan untuk istilah teknis, singkatan, atau angka besar bila rawan salah baca (di catatan terpisah agar tidak masuk ke teks `EXCaption`).
- Durasi frame di kode disimpan secara parametrik dari `chapters.json` / config durasi sehingga user mudah menyesuaikan timing setelah file VO asli selesai.

---

## 4. Arah Visual, Compositing & Variasi Ilustrasi

Arah visual EXCODE adalah **Hybrid Cinematic Tech Documentary**: footage nyata, screen recording, ilustrasi teknis, dan motion graphics harus terasa berada di **satu ruang kamera dan satu proses color grading**, bukan seperti stiker kotak yang ditempel di atas kanvas.

### A. Prinsip Anti-Repetition (Wajib)
Dalam satu video:
- **Minimal 3 archetype visual berbeda** harus digunakan.
- **Dilarang memakai archetype visual yang sama di 2 beat berurutan.**
- Satu scene hanya boleh memiliki **1 fokus visual utama** (bukan `Kicker + Headline + Bullet List + Footage + Diagram` sekaligus).
- **Ilustrasi selektif (WAJIB):** Ilustrasi/diagram **tidak wajib** di setiap scene. Banyak beat cukup kuat hanya dengan footage/screen-recording nyata + satu anchor angka/telemetri saja. Diagram hanya dipakai saat ia membedah mekanisme yang tidak terlihat di footage — memaksakan diagram di semua scene membuat video terasa seperti tutorial presentasi, bukan dokumenter teknologi sinematik.

### B. Library Archetype Visual EXCODE
1. **Full-Bleed Real Footage + Kinetic Anchor:** Footage nyata/screen recording memenuhi 100% layar dengan *scrim* gelap, ditemani 1 angka atau kata kunci tajam.
2. **Footage + Anchored SVG Telemetry:** Garis penunjuk, vektor alur sinyal, marker komponen, atau highlight Electric Blue menempel langsung di area objek dalam footage (bukan ditaruh di kotak terpisah).
3. **Exploded Cutaway / Cross-Section:** Ilustrasi penuh kanvas membedah struktur dalam objek (lapisan wafer chip, serat fiber, arsitektur memori) tanpa bingkai kotak kaku.
4. **Topology / Route / Timeline Map:** Alur perjalanan data, peta kabel laut, atau linimasa produk yang bergerak mengikuti kamera pan/zoom.
5. **Artifact / Terminal / UI Reconstruction:** Potongan terminal, cuplikan log, struktur packet, atau mockup antarmuka aplikasi yang terasa autentik (minimalis, tidak jadi HUD berisik).
6. **Scale / Split-Screen Comparison:** Perbandingan langsung dua generasi hardware, kecepatan, atau ukuran lewat layar terbelah vertikal/diagonal/proporsional.
7. **Typographic Punch (Pattern Interrupt):** 1–2,5 detik layar bersih menampilkan angka raksasa atau 2–4 kata kontras sebagai jeda visual tajam.
8. **Zoom-Blur Bridge:** Transisi dari footage nyata penuh → *scale in* + *blur* ringan + *dim* → ilustrasi SVG muncul tajam seolah membedah isi footage → keluar kembali ke footage.

### C. Menyatukan Assets Asli & Ilustrasi (Compositing)
1. **Hindari pola "2 kotak terpisah":** Jangan menaruh footage di `EXFootagePlate` atas lalu memaksa ilustrasi di `EXDiagramShell` bawah. Gunakan *overlay*, *masking*, *split-frame* tanpa gap berlebih, atau transisi zoom-blur.
2. **Color matching media:** Olah foto/footage agar menyatu dengan Near Black `#09090B` (misal CSS filter ringan `contrast(1.08–1.15) saturate(0.75–0.9) brightness(0.78–0.9)`).
3. **Revisi Aturan Gradient:**
   - **DILARANG:** decorative neon/rainbow/cyberpunk gradient, tombol/teks gradasi, glow berlebihan, HUD dekoratif tanpa fungsi, partikel acak, dan glitch spam.
   - **DIIZINKAN & DISARANKAN:** *compositing gradient* fungsional—linear dark scrim untuk keterbacaan teks, radial vignette, *edge feathering* mask agar tepi foto melebur ke latar, dan *light falloff* tipis di objek ilustrasi.
4. **Unified Grade Layer:** Letakkan satu lapisan pemersatu tipis di **atas seluruh stack** (`Footage + SVG + Graphics`, tepat di bawah atau sejajar dengan UI caption) berisi *subtle vignette*, *color wash* Near Black tipis, dan *fine grain/noise* lokal agar footage nyata dan ilustrasi SVG berbagi tekstur yang sama.
5. **Ritme gerak (Motion):** Setiap 2–4 detik harus ada perubahan visual bermakna (cut, kamera push/pull pelan, layer baru masuk, atau fokus berpindah). Hindari slide diam lebih dari 4 detik.

---

## 5. Pembagian Kerja (AI vs User)

| Tahap | Penanggung Jawab | Keterangan |
|---|---|---|
| Riset, naskah VO & struktur beat | **AI** | Menyimpan di `lib/` (`story.md`, narasi, `chapters.json`, `manifest.json`) |
| Kode scene, SVG, animasi & placeholder | **AI** | Menulis `layout.tsx`, `component/*`, fallback placeholder jika aset belum ada |
| Daftar kebutuhan footage asli | **AI** | Menulis & menjaga `assets/README.txt` berisi daftar lengkap file untuk diunduh |
| **Download footage asli & foto lokal** | **User** | User mengunduh sendiri lalu menaruhnya di `assets/<chapterId>.mp4` atau `assets/photos/` |
| **Perekaman / pembuatan VO** | **User** | AI tidak membuat audio TTS otomatis; timing kode mudah disesuaikan user |
| Cek tipe, validasi & optional preview still | **AI** | `npm run typecheck`, `npm run validate`, dan spot-check `remotion still` bila diperlukan |
| **Render video final** | **User** | User menjalankan render final sendiri |

---

## 6. Struktur Produksi (Isolasi Channel — Tetap)

```text
src/content/excode/
  README.md                  panduan & kontrak channel (dokumen ini)
  theme.ts                   palet EXCODE + preset art direction
  ui.tsx                     UI kit & helper opsional khas EXCODE
  assets/                    aset bersama level channel (mis. texture/grain lokal)
  {id-konten}/
    layout.tsx               susunan scene bebas-variasi khas EXCODE (ekspor makeScenes)
    component/               scenes, svg-animation, narasi, footage, index
    assets/
      README.txt             DAFTAR WAJIB footage yang akan didownload user
      photos/                foto lokal konten (diimpor lewat src/lib/asset-url.ts)
      <chapterId>.mp4        footage asli (nama file mengikuti ID di chapters.json)
    lib/                     manifest.json, chapters.json, narasi, visual, story.md
```

### Komponen `ui.tsx` (Toolkit Opsional)
Komponen existing tetap dipertahankan agar konten lama tidak rusak: `EXBg`, `EXMeta`, `EXKicker`, `EXHeadline`, `EXChips`, `EXNumbered`, `EXDiagramShell`, `EXCaption`, `EXFootagePlaceholder`, `EXReveal`, `EXFootagePlate`.

> **Catatan:** Untuk konten baru, `EXFootagePlate`, `EXDiagramShell`, dan `EXNumbered` bersifat opsional—tidak perlu dipanggil di setiap scene. Jika menambahkan helper baru seperti `EXUnifiedGrade`, taruh di `ui.tsx` tanpa menghapus ekspor existing.

---

## 7. Aturan Aset, Placeholder & `assets/README.txt`

1. **Hanya aset lokal:** Semua foto dan footage diambil dari `{id-konten}/assets/` dan foto diimpor dari `assets/photos/` melalui `src/lib/asset-url.ts`. **Dilarang** menautkan URL eksternal.
2. **Standar Placeholder Footage (Saat File Belum Ada):**
   - Jika `<chapterId>.mp4` atau foto lokal belum tersedia di `assets/`, komponen footage (`EXFootagePlate` atau wrapper media full-bleed) **tidak boleh error/blank**, dan harus otomatis menampilkan **placeholder bergaya EXCODE** dengan **ukuran, posisi, rasio, serta compositing yang persis sama** dengan target footage aslinya.
   - Placeholder minimal memuat: nama file target (`<chapterId>.mp4`), orientasi/rasio slot, ringkasan 1 baris adegan yang akan tampil, dan label mono `SLOT FOOTAGE — BELUM TERSEDIA`.
   - Begitu user menaruh file `<chapterId>.mp4` di folder `assets/`, placeholder otomatis tergantikan tanpa mengubah `layout.tsx` maupun kode SVG overlay.
   - Slot footage bisa berupa **video/screen-recording** (klip asli yang direkam/dipotong user sesuai durasi slot) maupun **gambar/foto** konteks — jangan terpaku pada gambar diam saja; bila adegan menuntut gerak, utamakan video.
3. **Format Wajib `{id-konten}/assets/README.txt`:**
   Setiap membuat atau mengubah konten, AI wajib mengisi/memperbarui `assets/README.txt` dengan daftar konkret footage yang perlu diunduh user:

```text
DAFTAR FOOTAGE — {slug-konten}
Taruh file MP4 di folder ini dengan nama persis sesuai kolom File.
Setelah file ditambahkan, jalankan: npm run footage:check

[ ] File       : hook.mp4 (atau sesuai <chapterId> di chapters.json)
    Slot/Posisi: Full-bleed background 9:16 (1080x1920), 0–3.5 dtk
    Durasi min : 4 detik
    Deskripsi  : Close-up server rack / kabel fiber optik bergerak pelan, gelap/moody
    Kata kunci : "server room dark close up", "fiber optic cable glowing blue macro"
    Alternatif : Foto resolusi tinggi di assets/photos/ (jika video belum ada)

[ ] File       : beat-2.mp4
    Slot/Posisi: Split atas 16:9 / 4:3, 10–18 dtk
    Durasi min : 8 detik
    Deskripsi  : Aktivitas mengetik di layar terminal atau inspeksi hardware makro
    Kata kunci : "microchip macro shot", "engineer coding dark screen"
    Alternatif : —
```

4. **Verifikasi slot footage:** Setelah user menaruh file ke `assets/`, jalankan `npm run footage:check`.
5. **Konten lama:** ID `chapterId` lama (seperti `prolog`, `bab-1`, `vonis`, `sesudahnya`) tetap didukung penuh. Untuk konten baru, `chapterId` boleh menggunakan penamaan beat yang lebih fleksibel (`hook`, `konteks`, `mekanisme-1`, `reveal`, `payoff`, dll.) selama konsisten antara `chapters.json`, `assets/README.txt`, dan nama file `.mp4`.

---

## 8. Validasi (Sebelum Diserahkan ke User)

AI tidak menjalankan render video penuh. Sebelum menyerahkan hasil kerja, pastikan lulus pengecekan berikut:

```bash
npm run typecheck
npm run validate
npx remotion still src/remotion/index.ts KorexVertical out/check/cek.png --frame=500 --props='{"slug":"gps-jam-angkasa"}'
```
*(Ganti `slug` dan `--frame` sesuai konten yang dikerjakan; gunakan ID komposisi yang terdaftar di `src/remotion/index.ts`—saat ini `KorexVertical`.)*

---

*EXCODE — Narasi memicu rasa ingin tahu. Visual menjelaskan mekanisme. Cerita membuat orang mengingat.*
