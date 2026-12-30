# Time Null

**Beyond Time. Beyond Reality.**

Dokumen ini adalah kontrak utama brand, etika editorial, narasi, arah visual, dan produksi channel **Time Null** di project Remotion + Next.js. Semua AI maupun kontributor yang membuat atau mengedit konten Time Null wajib mematuhi **prinsip editorial**, menjaga **art direction terkunci (Locked)**, dan memvariasikan **eksekusi kreatif (Unlocked)** di setiap video.

---

## 1. Tentang Time Null

Time Null adalah channel informasi investigatif format short-form vertikal yang mengupas sisi gelap, tersembunyi, dan jarang dibahas dari dunia di sekitar kita.

Tujuannya **bukan** mengagungkan kejahatan atau memancing sensasi murahan, melainkan membantu penonton memahami pola, fakta terverifikasi, dampak, dan sisi lain dari sebuah peristiwa secara dingin, tajam, dan bertanggung jawab.

**Karakter brand:**
- Tenang, kritis, investigatif, dan tidak sensasional.
- Dark, misterius, sinematik, dan bernuansa noir-futuristik.
- Tajam karena keakuratan kronologi dan bukti, bukan karena efek horor murahan.

**Pilar Konten:**
1. **Kasus Kriminal:** Kronologi terverifikasi, proses hukum, temuan penyelidikan publik, serta dampak terhadap korban, keluarga, dan masyarakat.
2. **Dunia Bawah Tanah:** Fenomena ekonomi/komunitas bawah tanah, modus penipuan/pemerasan/kejahatan terorganisasi yang perlu diwaspadai, berbasis laporan publik (*edukatif & pencegahan*).
3. **Misteri dan Informasi Tersembunyi:** Peristiwa belum terpecahkan, arsip sejarah jarang dibahas, serta fenomena sosial/teknologi berbasis dokumentasi nyata.
4. **Investigasi dan Jejak Digital:** Analisis OSINT (sumber terbuka), privasi, keamanan digital, manipulasi informasi, dan tren kejahatan siber tingkat edukatif.

---

## 2. Prinsip Editorial & Pedoman Sumber (WAJIB)

Seluruh konten Time Null terikat pada aturan berikut tanpa pengecualian:

1. Mengutamakan fakta dan memeriksa sumber sebelum menerbitkan konten.
2. Memisahkan dengan tegas mana **fakta terverifikasi**, **dugaan**, **teori**, dan **spekulasi**.
3. Tidak menyajikan rumor sebagai kebenaran.
4. Menghindari judul, hook, atau visual yang menyesatkan.
5. Menghormati korban, keluarga, dan pihak yang terdampak.
6. Tidak mengagungkan pelaku atau menjadikan kejahatan sebagai sesuatu yang patut ditiru.
7. Tidak membagikan data pribadi, identitas sensitif, atau informasi yang dapat membahayakan seseorang.
8. **Dilarang keras** memberikan panduan/instruksi praktis melakukan kejahatan, mengakses pasar ilegal, menghindari penegakan hukum, atau menyalahgunakan teknologi.
9. Memperbaiki konten apabila ditemukan kekeliruan yang berarti.

**Hierarki Sumber:**
- *Utama:* dokumen resmi & catatan pengadilan publik, pernyataan lembaga berwenang, jurnal ilmiah/akademik, media dengan standar editorial jelas, buku/arsip/laporan institusi kredibel.
- *Hati-hati:* informasi dari forum, media sosial, atau sumber anonim tidak boleh diperlakukan sebagai fakta tanpa verifikasi tambahan.

---

## 3. Kontrak Locked vs Unlocked

### A. Locked (Art Direction — Dilarang Diubah)
AI **tidak boleh** mengubah elemen berikut di konten mana pun:

| Elemen | Ketentuan Tetap |
|---|---|
| Palet resmi | Ink `#0B0A12`, Ink Deep `#07060C`, Panel `#16131F`, Ivory `#F2EFE9`, Ungu `#9B7BF0` & `#C9B8FF`, Muted `#9A93AC`, kertas dossier lavender `#E8E3F2` dengan tinta `#191620`. **Dilarang memakai amber/orange.** |
| Karakter visual | Noir investigatif, tenang, dingin, misterius, presisi tinggi |
| Tipografi | Headline serif tajam, label/timestamp monospace, aksen mesin-tik khusus saat menampilkan artefak dossier |
| Caption VO | `TNCaption`: blok gelap terpusat, tipografi serif, maksimal 1–2 baris lewat `captionLines()` |
| Isolasi channel | Struktur folder, nama file, aturan aset lokal, dan kontrak pembagian kerja manual |

### B. Unlocked (Wajib Dikreasikan Ulang per Konten & per Scene)
AI **bebas dan wajib bervariasi** di area berikut:

- **Susunan `layout.tsx`:** Tidak ada cetakan baku per scene. Dilarang mengulang layout yang identik dari konten sebelumnya.
- **Jumlah dan ritme beat:** Tidak wajib mengikuti pola kaku `prolog → bab-1 → vonis → sesudahnya → sumber`.
- **Selektivitas artefak dossier:** Kertas lavender miring, stempel `BERKAS 0X`, dan sudut kemiringan **dilarang** dipaksa muncul di setiap bab. Pakai maksimal 1–2 kali di momen bukti paling penting agar bobotnya tetap kuat.
- **Selektivitas `verdictStamp()`:** Stempel vonis hanya dipakai jika kasus memang memiliki putusan/status resmi. Untuk misteri terbuka atau kasus yang belum tuntas, jangan paksakan stempel vonis.
- **Selektivitas ornamen:** Cincin waktu ungu di `TNBg` tidak wajib mendominasi setiap scene; scene *full-bleed footage*, *map trace*, atau *blackout serif* boleh hadir bersih.
- **Komponen `ui.tsx` bersifat opsional:** AI bebas merender `<OffthreadVideo>`, `<Img>`, dan `<svg>` penuh ke kanvas tanpa membungkus semuanya dengan `TNFootagePlate` dan `TNDiagramShell`.

---

## 4. Narasi Short-Form (Calm Investigative Cold-Open)

Berhenti membuka video seperti makalah akademik (`Pembuka → Latar belakang → Definisi → Analisis → Kesimpulan → Referensi`). Penonton short-form butuh langsung ditarik ke inti anomali dengan tenang namun menggigit.

### Aturan Penulisan Wajib
1. **Cold-Open Hook 1–3 detik (≤15 kata):** Mulai *in media res*—masuk langsung ke kejanggalan waktu, angka terverifikasi yang janggal, celah pengawasan, atau fakta kontradiktif yang tenang namun menusuk. **Hindari** basa-basi pembuka (*"Di video kali ini..."*, *"Tahukah kamu sebuah kasus..."*) dan **hindari** sensasionalisme clickbait palsu.
2. **Konteks disisipkan saat cerita berjalan:** Jangan menaruh satu bab khusus berisi definisi istilah sebelum misteri bergerak. Beri konteks secukupnya tepat di kalimat yang membutuhkannya.
3. **Jaga kejelasan status fakta:** Tandai dugaan/klaim secara ringkas dan natural (*"Menurut berkas dakwaan..."*, *"Belum ada bukti publik yang memastikan..."*), bukan paragraf disclaimer kaku.
4. **Jangan duplikasi VO di layar:** Hindari menumpuk headline panjang + kertas catatan penuh + panel diagram + caption VO di saat bersamaan. Maksimal **1 fokus visual + 1 anchor timestamp/angka/frasa pendek**.
5. **Ritme investigatif short-form (durasi maksimal 3 menit):**
   - **0–3 dtk — Cold-Open Anomaly:** Detail ganjil, selisih waktu, angka, atau fakta terverifikasi paling dingin.
   - **3–12 dtk — Anchor Case:** Siapa/di mana/kapan secara ringkas tanpa memperlambat tensi.
   - **12–48 dtk — Evidence Trail:** Rangkaian jejak, kronologi, atau pola yang bergerak per 3–5 detik (fakta dipisah jelas dari asumsi).
   - **48–65 dtk — Reveal / Open Weight:** Apa yang terbukti, apa dampaknya, atau bagian mana yang masih menyisakan tanda tanya.
   - **Closing & Sumber:** Berhenti pada satu kalimat reflektif atau pertanyaan terbuka yang faktual, lalu tutup dengan **scene SUMBER visual di akhir video** yang menampilkan daftar rujukan secara jelas dan rapi. Micro-credit 1 baris tetap dipakai di Chrome saat fakta/angka disebut; daftar lengkap juga disimpan di deskripsi video dan `lib/story.md`.

### Contoh Transformasi Hook

- **Kasus Finansial / Korupsi (Illustrative)**
  - *Hindari:* "Hari ini kita akan membahas kronologi kasus korupsi besar yang merugikan negara. Pertama, mari kita pahami latar belakangnya."
  - *Gaya Time Null:* "Tiga transaksi resmi berlangsung dalam 40 menit. Nilai kerugiannya baru benar-benar disadari publik empat tahun kemudian."

- **Kasus Misteri / Arsip (Illustrative)**
  - *Hindari:* "Ada sebuah peristiwa misterius yang terjadi di tahun 1980-an dan sampai sekarang banyak teori tentang itu."
  - *Gaya Time Null:* "Rekaman menara berhenti tepat pukul 02.14. Saat sistem aktif lagi dua menit kemudian, satu titik di radar sudah tak pernah kembali."

### Format Naskah VO (Siap Rekam User)
Karena **VO direkam/dibuat sendiri oleh user**, AI wajib menyiapkan naskah bersih siap baca di `lib/story.md` (dan modul narasi), lengkap dengan:
- Estimasi durasi per beat (patokan tenang ~125–145 kata/menit—sedikit lebih lambat dan berwibawa daripada channel hiburan).
- Penanda jeda (`/` = ±0.4 dtk, `//` = ±0.8 dtk hening investigatif) bila dibutuhkan.
- Panduan pengucapan nama tokoh/lembaga/istilah hukum/tanggal di catatan terpisah agar tidak masuk ke teks `TNCaption`.
- Durasi frame disimpan parametrik melalui `chapters.json` sehingga mudah disesuaikan setelah file VO final user tersedia.

---

## 5. Arah Visual, Compositing & Variasi Ilustrasi

Visual Time Null adalah **Noir Archival Investigation**: atmosfer gelap yang terkendali, jejak bukti yang bersih, dan kontras tajam antara realitas (footage/foto asli) dengan rekonstruksi visual (peta, timeline, garis analisis, dokumen).

### A. Prinsip Anti-Repetition (Wajib)
Dalam satu video:
- **Minimal 3 archetype visual berbeda** harus digunakan.
- **Dilarang memakai archetype visual yang sama di 2 beat berurutan.**
- Satu scene hanya boleh menonjolkan **1 fokus visual utama** (bukan `Footage + Kertas Lavender Miring + Stempel + Diagram Arsip` semuanya hadir dalam satu layar).
- **Ilustrasi selektif (WAJIB):** Ilustrasi/diagram **tidak wajib** di setiap scene. Banyak beat cukup kuat hanya dengan footage asli + tipografi serif tajam saja. Diagram hanya dipakai saat ia menjelaskan mekanisme/angka yang tidak dapat disampaikan footage — memaksakan diagram di semua scene membuat video terasa seperti tutorial presentasi, bukan investigasi sinematik.

### B. Library Archetype Visual Time Null
1. **Atmospheric Full-Bleed Footage + Serif Punch:** Footage lokasi/arsip/kota malam memenuhi 100% layar dengan *wash* Ink `#0B0A12` + tint ungu tipis, dihantam 1 angka/jam/frasa serif tajam.
2. **CCTV / Timestamp Frame + Anchored SVG Callout:** Bingkai bergaya arsip/timestamp di atas footage asli dengan garis penunjuk ungu `#9B7BF0`/`#C9B8FF`, lingkaran fokus, atau lintasan pergerakan yang menempel ke objek.
3. **Selective Dossier / Redacted Artifact:** Kertas lavender `#E8E3F2`, potongan dokumen publik, log percakapan teranonimkan, atau catatan kronologi mesin-tik (digunakan hemat untuk 1–2 beat bukti kunci).
4. **Geospatial / Route / Money-Trail Map:** Peta gelap minimalis dengan titik lokasi, jalur pergerakan, atau hubungan aktor dalam garis `#9B7BF0` / `#C9B8FF` yang hidup mengikuti alur VO.
5. **Forensic Timeline Scrubber:** Garis waktu horizontal/vertikal yang bergerak tegas di antara jam/tanggal kritis untuk memperlihatkan celah atau anomali durasi.
6. **Split-Frame Verification:** Layar terbelah membandingkan dua elemen (mis. pernyataan resmi vs dokumen audit, sebelum vs sesudah kejadian).
7. **Micro-Cutaway / Digital Trace Illustration:** Visualisasi SVG abstrak/bersih untuk jejak digital, celah protokol, atau struktur jaringan tersembunyi tanpa pernah memuat instruksi penyalahgunaan.
8. **Pure Noir Typographic Pause:** Layar hampir gelap pekat (`#07060C`) selama 1–2,5 detik menampilkan satu tanggal, nilai kerugian, atau kutipan resmi sebagai jeda tegang.

### C. Menyatukan Assets Asli & Ilustrasi (Compositing)
1. **Lepas struktur berundak kaku:** Jangan memaksa pola *"footage di atas + kertas menimpa + diagram di bawah"*. Gunakan integrasi *full-bleed*, *zoom-blur transition*, *spotlight mask*, dan anotasi SVG langsung di atas bidang footage.
2. **Color grading noir konsisten:** Terapkan penyesuaian warna lembut pada foto/footage agar menyatu dengan Ink `#0B0A12` (misal desaturasi dingin ringan, *contrast* sedikit dinaikkan, *brightness* direduksi agar highlight ivory dan garis ungu langsung terbaca). **Tanpa tint amber/orange.**
3. **Revisi Aturan Gradient:**
   - **DILARANG:** neon ungu menyala berlebihan, cyberpunk glow, decorative rainbow/amber gradients, dan efek glitch/horror sensasional.
   - **DIIZINKAN & DISARANKAN:** *compositing gradient* gelap yang terkendali—linear ink scrim `#07060C`, radial shadow vignette, *edge feathering* agar tepi arsip/foto menyatu mulus ke latar gelap, serta *soft light falloff* sangat tipis.
4. **Unified Grade Layer:** Letakkan satu lapisan pemersatu tipis di **atas seluruh stack** (`Footage + SVG + Artifact`) berupa *vignette* ink pekat tipis, *cool purple/ink wash* sangat rendah opacity, dan *subtle film grain* lokal.
5. **Ritme gerak:** Pergerakan kamera lambat, terkendali, namun tidak mati—lakukan cut, *pan/zoom*, atau kemunculan jejak/anotasi baru setiap 2–4 detik sesuai ritme narasi.

---

## 6. Pembagian Kerja (AI vs User)

| Tahap | Penanggung Jawab | Keterangan |
|---|---|---|
| Riset sumber kredibel, naskah VO & struktur beat | **AI** | Menyimpan di `lib/` (`story.md`, narasi, `chapters.json`, `manifest.json`) termasuk daftar sumber |
| Kode scene, SVG, animasi & placeholder | **AI** | Menulis `layout.tsx`, `component/*`, fallback placeholder jika aset belum ada |
| Daftar kebutuhan footage asli | **AI** | Menulis & menjaga `assets/README.txt` berisi daftar lengkap file untuk diunduh |
| **Download footage asli & foto lokal** | **User** | User mengunduh sendiri lalu menaruhnya di `assets/<chapterId>.mp4` atau `assets/photos/` |
| **Perekaman / pembuatan VO** | **User** | AI tidak membuat audio TTS otomatis; timing kode mudah disesuaikan user |
| Cek tipe, validasi & optional preview still | **AI** | `npm run typecheck`, `npm run validate`, dan spot-check `remotion still` bila diperlukan |
| **Render video final** | **User** | User menjalankan render final sendiri |

---

## 7. Struktur Produksi (Isolasi Channel — Tetap)

```text
src/content/timenull/
  README.md                  panduan, etika & kontrak channel (dokumen ini)
  theme.ts                   palet noir + verdictStamp()
  ui.tsx                     UI kit & helper opsional khas Time Null
  assets/                    aset bersama level channel (mis. grain/texture lokal)
  {id-konten}/
    layout.tsx               susunan scene bebas-variasi khas Time Null (ekspor makeScenes)
    component/               scenes, svg-animation, narasi, footage, index
    assets/
      README.txt             DAFTAR WAJIB footage yang akan didownload user
      photos/                foto lokal konten (diimpor lewat src/lib/asset-url.ts)
      <chapterId>.mp4        footage asli (nama file mengikuti ID di chapters.json)
    lib/                     manifest.json, chapters.json, narasi, visual, story.md
```

### Komponen `ui.tsx` (Toolkit Opsional)
Komponen existing tetap dipertahankan agar konten lama tidak rusak: `TNBg`, `TNMeta`, `TNKicker`, `TNHeadline`, `TNPanel`, `TNChips`, `TNNumbered`, `TNDiagramShell`, `TNCaption`, `TNFootagePlaceholder`, `TNReveal`, `TNFootagePlate`, serta `verdictStamp()` dari `theme.ts`.

> **Catatan:** Untuk konten baru, semua wadah (`TNPanel`, `TNDiagramShell`, `TNFootagePlate`, stempel `BERKAS 0X`, maupun `verdictStamp()`) bersifat selektif dan opsional. Helper compositing seperti `TNUnifiedGrade` dapat ditambahkan di `ui.tsx` tanpa menghapus ekspor existing.

---

## 8. Aturan Aset, Placeholder & `assets/README.txt`

1. **Hanya aset lokal:** Semua foto dan footage diambil dari `{id-konten}/assets/` dan foto diimpor dari `assets/photos/` melalui `src/lib/asset-url.ts`. **Dilarang** menautkan URL eksternal.
2. **Standar Placeholder Footage (Saat File Belum Ada):**
   - Jika `<chapterId>.mp4` atau foto lokal belum tersedia di `assets/`, komponen footage (`TNFootagePlate` atau wrapper media full-bleed) **tidak boleh error/blank**, dan harus otomatis menampilkan **placeholder noir bergaya Time Null** (panel `#16131F` dengan garis tipis ungu/muted) dalam **ukuran, posisi, rasio, dan compositing yang identik** dengan footage finalnya.
   - Placeholder minimal memuat: nama file target (`<chapterId>.mp4`), orientasi/rasio slot, deskripsi singkat bukti/adegan, dan label mono `SLOT FOOTAGE — BELUM TERSEDIA`.
    - Begitu user meletakkan file `.mp4` di `assets/`, placeholder langsung tergantikan tanpa menyentuh `layout.tsx` atau overlay SVG.
    - Slot footage bisa berupa **video** (klip asli yang dipotong user sesuai durasi slot) maupun **gambar/foto** konteks — jangan terpaku pada gambar diam saja; bila adegan menuntut gerak, utamakan video.
3. **Format Wajib `{id-konten}/assets/README.txt`:**
   Setiap membuat atau mengubah konten, AI wajib mengisi/memperbarui `assets/README.txt` dengan daftar konkret footage yang perlu diunduh user (tanpa menyertakan data pribadi sensitif atau instruksi berbahaya):

```text
DAFTAR FOOTAGE — {slug-konten}
Taruh file MP4 di folder ini dengan nama persis sesuai kolom File.
Setelah file ditambahkan, jalankan: npm run footage:check

[ ] File       : hook.mp4 (atau sesuai <chapterId> di chapters.json)
    Slot/Posisi: Full-bleed atmospheric 9:16 (1080x1920), 0–4 dtk
    Durasi min : 5 detik
    Deskripsi  : Suasana kota malam/pelabuhan/gedung pengadilan remang, kamera pelan
    Kata kunci : "dark night city rain moody vertical", "courthouse night architecture"
    Catatan    : Pastikan tidak menampilkan wajah korban/pihak privat tanpa sumber resmi
    Alternatif : Foto arsip/publik di assets/photos/ (jika video belum ada)

[ ] File       : beat-3.mp4
    Slot/Posisi: Split frame + garis analisis ungu, 18–26 dtk
    Durasi min : 8 detik
    Deskripsi  : Tangan membalik dokumen / tumpukan berkas di meja gelap
    Kata kunci : "legal documents desk dark moody", "archive files hands close up"
    Alternatif : —
```

4. **Verifikasi slot footage:** Setelah user menaruh file ke `assets/`, jalankan `npm run footage:check`.
5. **Konten lama:** ID `chapterId` lama (`prolog`, `bab-1`, `vonis`, `sesudahnya`) tetap didukung penuh. Untuk konten baru, `chapterId` bebas mengikuti nama beat (`hook`, `anchor`, `jejak-1`, `reveal`, `closing`, dll.) selama sinkron antara `chapters.json`, `assets/README.txt`, dan nama file `.mp4`.

---

## 9. Validasi (Sebelum Diserahkan ke User)

AI tidak menjalankan render video penuh. Sebelum menyerahkan hasil kerja, pastikan lulus pengecekan berikut:

```bash
npm run typecheck
npm run validate
npx remotion still src/remotion/index.ts KorexVertical out/check/cek.png --frame=571 --props='{"slug":"timah-harvey-moeis"}'
```
*(Ganti `slug` dan `--frame` sesuai konten yang dikerjakan; gunakan ID komposisi yang terdaftar di `src/remotion/index.ts`—saat ini `KorexVertical`.)*

---

*Time Null — melihat lebih jauh dari apa yang terlihat.*
