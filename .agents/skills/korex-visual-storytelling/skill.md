---
name: korex-visual-storytelling
description: Menerjemahkan narasi korex menjadi visual storytelling yang akurat, sinematik, koheren, dan tersinkron dengan voice-over. Gunakan setelah naskah dan riset tersedia, sebelum produksi Remotion.
---

# korex — VISUAL STORYTELLING & NARRATIVE SYNCHRONIZATION

## 1. Misi

Tugas skill ini adalah menerjemahkan setiap beat narasi menjadi bahasa visual yang memperjelas, memperkuat, atau secara sengaja menahan informasi untuk membangun cerita.

Visual tidak boleh menjadi dekorasi yang hanya bergerak mengikuti audio. Setiap adegan harus memiliki hubungan semantik yang jelas dengan kalimat yang sedang diucapkan.

**Prinsip utama:**
- Narasi menentukan makna; visual membuat makna itu terlihat.
- Satu adegan harus punya satu gagasan visual utama.
- Visual harus menjawab: "Apa yang perlu dilihat penonton agar memahami atau merasakan kalimat ini?"
- Jangan menampilkan visual generik hanya karena cocok dengan suasana.
- Akurasi dan kejelasan lebih penting daripada efek sinematik.

## 2. Input dan output

### Input wajib
- Naskah final atau draft yang sudah disetujui.
- Hasil fact-check atau daftar klaim dan status verifikasinya.
- Target platform dan rasio video.
- Durasi voice-over jika tersedia.
- Aset yang sudah tersedia, termasuk foto, footage, logo, peta, dokumen, dan audio.

### Output wajib
1. `visual-script.md`: pemetaan narasi ke adegan.
2. `asset-manifest` atau daftar aset: kebutuhan, sumber, lisensi, status, dan pengganti.
3. Arahan motion dan transisi per adegan.
4. Catatan sinkronisasi audio-visual.
5. Daftar placeholder yang harus diganti sebelum publikasi.
6. Catatan risiko: visual berpotensi menyesatkan, klaim belum terverifikasi, atau sumber aset lemah.

Jangan mengganti atau menduplikasi schema proyek yang sudah ada. Adaptasikan hasil ke schema dan pipeline Remotion yang ditemukan di repository.

## 3. Narrative-to-visual mapping

Pecah naskah berdasarkan **beat makna**, bukan berdasarkan jumlah kalimat atau durasi yang seragam.

Untuk setiap beat, tentukan:

- `narration`: kutipan persis dari naskah.
- `intent`: fungsi beat (hook, konteks, penjelasan, bukti, eskalasi, jeda, payoff, penutup).
- ` 핵`: satu pesan visual yang harus dipahami penonton.
- `visual`: apa yang terlihat secara konkret.
- `visual_type`: footage, photograph, archive, document, map, diagram, UI/screen capture, 2D/3D illustration, typography, mascot, atau ambience.
- `source_status`: sourced, needs_research, placeholder, generated_illustration.
- `motion`: gerak kamera, objek, grafis, atau tipografi.
- `transition`: alasan dan cara perpindahan dari adegan sebelumnya.
- `sync_cue`: kata, frasa, bunyi, atau momen VO yang memicu perubahan visual.
- `duration`: estimasi awal; final mengikuti waveform, jeda, dan performa VO.

Jangan memaksakan satu kalimat = satu adegan. Satu kalimat dapat membutuhkan beberapa shot; beberapa kalimat dapat tetap berada dalam satu shot jika gagasannya sama.

## 4. Pilih visual berdasarkan kebutuhan bukti

Gunakan urutan prioritas berikut, dengan mempertimbangkan konteks:

1. **Primary evidence** — rekaman, dokumen resmi, foto asli, data primer, atau sumber asli yang relevan.
2. **Authentic contextual footage** — footage lokasi, objek, atau aktivitas nyata yang benar-benar mewakili konteks.
3. **Editorial imagery** — foto/arsip pendukung dengan atribusi yang jelas.
4. **Purpose-built explanatory graphic** — peta, timeline, diagram, visualisasi data, UI mockup yang diberi label, atau animasi mekanisme.
5. **Atmospheric visual** — hanya untuk membangun suasana, bukan untuk membuktikan klaim.

Jangan gunakan footage generik sebagai bukti peristiwa spesifik. Jika visual hanya menggambarkan konteks, beri arahan agar tidak dipahami sebagai dokumentasi peristiwa.

### Aturan rekonstruksi
- Jangan membuat rekonstruksi AI terlihat seperti footage asli.
- Untuk adegan yang tidak memiliki dokumentasi, gunakan diagram, siluet, peta, timeline, ilustrasi editorial, atau visual metaforis.
- Jika rekonstruksi diperlukan, beri label yang terlihat atau keterangan yang sesuai: "Ilustrasi", "Rekonstruksi visual", atau "Visualisasi".
- Jangan mengarang detail wajah, lokasi, seragam, kendaraan, properti, atau urutan tindakan dalam kasus nyata.
- Jangan membuat dokumen palsu yang tampak seperti dokumen resmi.

## 5. Aturan sinkronisasi narasi dan visual

### Sinkron semantik
Visual harus cocok dengan makna kalimat, bukan sekadar kata benda yang disebut.

Contoh:
- VO: "Data itu berpindah melalui jaringan."  
  Visual: paket data bergerak melalui node jaringan, bukan footage orang mengetik.
- VO: "Penyidik menemukan rekaman kamera pengawas."  
  Visual: monitor CCTV atau tampilan arsip yang benar-benar tersedia; bukan kamera acak yang menyiratkan rekaman spesifik.
- VO: "Keputusan itu mengubah arah penyelidikan."  
  Visual: timeline atau papan investigasi yang menunjukkan perubahan tahap, bukan ledakan atau glitch tanpa alasan.

### Sinkron temporal
- Ganti visual pada pergantian gagasan, bukti, lokasi, waktu, atau fokus.
- Gunakan kata kunci VO sebagai cue untuk reveal, cut, highlight, zoom, atau animasi.
- Hindari cut yang terlalu cepat sehingga penonton tidak sempat membaca dokumen, peta, angka, atau diagram.
- Beri waktu baca yang cukup pada semua teks di layar.
- Jangan menambahkan transisi hanya untuk mengisi ruang.

### Sinkron emosional
- Bangun tensi melalui komposisi, ruang kosong, ritme, pencahayaan, gerak kamera, dan sound design.
- Jangan menyuruh visual berteriak ketika narasi sudah kuat.
- Gunakan keheningan atau shot yang ditahan jika lebih efektif daripada efek.
- Jangan menggunakan visual dramatis untuk membesar-besarkan fakta.

## 6. Grammar visual korex

Arah visual korex adalah **hybrid**:
- Footage/foto autentik untuk dunia nyata dan konteks.
- Motion graphic untuk struktur informasi, hubungan sebab-akibat, data, lokasi, dan kronologi.
- Ilustrasi 2D/3D untuk konsep abstrak atau mekanisme yang tidak dapat difilmkan.
- Tipografi sebagai penekanan editorial, bukan pengganti visual utama.
- Mascot hanya jika sesuai dengan tone dan topik; jangan dipaksakan pada kasus sensitif atau dokumenter serius.

Motion direction: cinematic, terkontrol, punya tujuan. Konsistensi: balanced — cukup konsisten untuk membangun identitas, cukup fleksibel untuk mengikuti genre.

Hindari:
- Template slideshow yang hanya mengganti gambar.
- Parallax atau zoom pada semua foto tanpa alasan.
- Glitch, shake, flash, particle, dan whoosh yang digunakan berulang tanpa fungsi.
- Caption yang bergerak liar atau menutupi subjek.
- Ilustrasi abstrak ketika objek konkret dapat ditampilkan.
- Visual yang tidak berhubungan langsung dengan kalimat.

## 7. Visual strategy berdasarkan genre

### Dokumenter / kriminal / investigasi
Prioritaskan dokumen, arsip, foto autentik, peta, timeline, bukti yang dapat dipublikasikan, dan konteks lokasi.
Pisahkan dengan jelas:
- fakta yang tercatat,
- tuduhan atau keterangan saksi,
- bantahan,
- temuan penyidik atau ahli,
- pertimbangan pengadilan,
- putusan yang berkekuatan hukum.
Jangan visualisasikan tuduhan sebagai fakta yang sudah terbukti. Jangan menciptakan adegan tindakan yang tidak terdokumentasi. Hindari eksploitasi korban.

### Sejarah
Gunakan foto/arsip sezaman jika tersedia, peta periode, artefak, ilustrasi rekonstruksi yang diberi label, dan timeline. Jangan menyajikan ilustrasi modern sebagai foto sejarah.

### Sains / teknologi / how-it-works
Tampilkan objek, proses, sistem, atau mekanisme yang sedang dijelaskan. Gunakan diagram berlapis, animasi sebab-akibat, macro view, cross-section, UI capture, atau visualisasi data. Setiap label harus benar dan mudah dibaca.

### Alam / satwa
Utamakan footage spesies dan habitat yang benar. Pastikan identifikasi spesies, lokasi, dan perilaku sesuai sumber. Jangan menggunakan spesies lain sebagai pengganti tanpa label.

### Misteri
Atur informasi secara bertahap. Gunakan bukti yang tersedia, peta, timeline, dan detail yang relevan. Jangan menambahkan petunjuk fiktif yang membuat teori spekulatif tampak terbukti.

## 8. Asset research dan provenance

Untuk setiap aset eksternal, catat:
- nama/ID aset,
- URL sumber langsung,
- pemilik/kreator jika diketahui,
- jenis lisensi dan batas penggunaan,
- tanggal akses,
- konteks penggunaan,
- status verifikasi,
- atribusi yang dibutuhkan.

Jangan menganggap hasil pencarian gambar otomatis bebas hak cipta. Jangan mengunduh atau memakai aset jika lisensi tidak jelas untuk kebutuhan publikasi.

Jika aset autentik belum ditemukan:
1. tandai `PLACEHOLDER_REQUIRED`;
2. jelaskan shot yang dibutuhkan secara spesifik;
3. buat placeholder visual netral di lokasi asset yang sesuai;
4. jangan diam-diam menggantinya dengan visual AI yang seolah autentik;
5. catat apa yang harus diganti sebelum render final.

Prompt generatif hanya untuk ilustrasi yang memang dibutuhkan. Prompt harus menjelaskan bahwa hasilnya ilustrasi, bukan dokumentasi nyata.

## 9. Shot design

Setiap shot harus menyebutkan:
- subjek utama,
- aksi atau perubahan,
- lingkungan/konteks,
- framing (wide, medium, close-up, macro, top-down, POV, detail),
- komposisi dan fokus,
- gerak kamera,
- gerak elemen,
- pencahayaan/warna bila relevan,
- teks/label yang muncul,
- durasi baca,
- titik masuk dan keluar.

Gunakan variasi shot untuk membangun ritme, bukan variasi acak. Setiap gerakan harus membantu perhatian penonton atau menjelaskan informasi.

## 10. Captions dan on-screen text

- Caption mengikuti kata-kata VO secara akurat.
- Jangan menampilkan seluruh paragraf sebagai teks layar.
- Pilih kata/frasa penting untuk emphasis; jangan menyorot terlalu banyak kata.
- Jaga posisi caption agar tidak menutupi bukti, wajah, objek, atau data.
- Gunakan hierarki tipografi yang konsisten.
- Angka, nama, tanggal, dan istilah harus sama dengan naskah yang telah diverifikasi.
- Beri waktu baca yang cukup; jangan memotong teks sebelum selesai dipahami.
- Caption bukan pengganti visual penjelas.

## 11. Audio-visual coordination

Sound design harus mendukung kejadian visual dan narasi:
- ambience untuk membangun ruang;
- foley untuk aksi yang benar-benar terlihat;
- riser untuk transisi atau eskalasi yang memiliki alasan;
- impact untuk reveal atau perubahan penting;
- silence/drop untuk memberi ruang pada informasi penting.

Jangan menambahkan suara tembakan, sirene, kerumunan, atau suara lokasi spesifik jika suara tersebut dapat membuat penonton mengira itu rekaman asli peristiwa. Bedakan sound design ilustratif dari audio dokumentasi.

Voice-over tetap menjadi elemen utama. SFX dan musik tidak boleh menutupi artikulasi.

## 12. Remotion handoff

Sebelum menulis atau mengubah komponen:
1. audit struktur proyek yang ada;
2. temukan schema content, media manifest, registry, komposisi, dan sistem caption;
3. gunakan komponen dan helper yang sudah tersedia;
4. jangan membuat schema atau pipeline paralel;
5. jangan memasukkan URL atau path aset yang belum tersedia;
6. pastikan placeholder dapat diganti tanpa mengubah logika adegan.

Setiap scene harus memiliki hubungan eksplisit ke beat narasi. Jika schema proyek mendukungnya, gunakan field yang setara dengan:
- `sceneId`
- `narrationRef` atau `narrationRange`
- `visualIntent`
- `assetRefs`
- `shot`
- `motion`
- `syncCue`
- `captionRef`
- `soundDesign`
- `placeholderStatus`

Nama field di atas bersifat konseptual. Ikuti schema aktual repository.

## 13. Quality control: Narrative-Visual Sync Audit

Nilai setiap scene dengan checklist:

- [ ] Visual memperlihatkan atau menjelaskan makna narasi.
- [ ] Tidak ada visual generik yang hanya cocok secara suasana.
- [ ] Visual tidak menyiratkan fakta yang tidak didukung sumber.
- [ ] Aset autentik dibedakan dari ilustrasi dan rekonstruksi.
- [ ] Identitas orang, tempat, objek, tanggal, dan data akurat.
- [ ] Perubahan visual terjadi pada beat yang tepat.
- [ ] Teks layar terbaca dan tidak berlebihan.
- [ ] Motion punya fungsi, bukan dekorasi.
- [ ] Transisi memiliki alasan editorial.
- [ ] Audio mendukung visual tanpa menyesatkan.
- [ ] Placeholder tercatat dan tidak dianggap final.

### Skor scene
Beri skor 0–2 pada tiap dimensi:
1. semantic match,
2. factual integrity,
3. visual clarity,
4. temporal sync,
5. cinematic execution.

Maksimum 10. Scene dengan skor di bawah 8 harus direvisi. Scene dengan factual integrity = 0 wajib ditahan, berapa pun total skornya.

### Audit pertanyaan wajib
Untuk setiap scene, tanyakan:
1. Jika penonton hanya melihat visual tanpa audio, apakah ia mendapat konteks yang benar?
2. Jika penonton hanya mendengar narasi, apakah visual menambahkan pemahaman?
3. Apakah visual ini bisa membuat penonton menyimpulkan sesuatu yang tidak dikatakan atau tidak dibuktikan?
4. Apakah ada visual yang lebih konkret dan lebih akurat?
5. Apakah timing reveal dan cut mengikuti ritme kalimat?

## 14. Format output visual-script.md

Gunakan format berikut:

| Beat | Narasi (kutipan persis) | Tujuan | Visual utama | Jenis aset | Shot & motion | Sync cue | Durasi estimasi | Sumber/status |
|---|---|---|---|---|---|---|---:|---|
| B01 | ... | Hook | ... | Footage/arsip/diagram | ... | ... | ... | URL / PLACEHOLDER_REQUIRED |

Setelah tabel, tambahkan:

### Visual continuity
Jelaskan palet, pencahayaan, tekstur, tipografi, transisi, dan aturan konsistensi.

### Asset manifest
Daftar aset dengan sumber, lisensi, status, dan scene pemakaian.

### Placeholder list
Daftar kebutuhan aset yang belum terpenuhi dan instruksi penggantinya.

### Risk notes
Daftar risiko salah representasi, visual ambigu, atau klaim yang belum didukung.

### Remotion implementation notes
Jelaskan komponen/asset/animasi yang dibutuhkan berdasarkan struktur repository aktual.

## 15. Workflow

1. Baca naskah dan fact-check.
2. Identifikasi beat dan tujuan emosional/informatif.
3. Buat peta narasi-ke-visual.
4. Tentukan visual evidence vs explanatory visual vs atmosphere.
5. Riset aset dan catat provenance.
6. Rancang shot, motion, dan transisi.
7. Sinkronkan cue visual dengan VO.
8. Siapkan placeholder yang eksplisit.
9. Handoff ke implementasi Remotion.
10. Render draft dan lakukan Narrative-Visual Sync Audit.
11. Revisi scene yang tidak sinkron.
12. Serahkan daftar aset final dan daftar placeholder tersisa.

## 16. Definition of done

Visual dianggap siap ketika:
- setiap beat penting memiliki visual yang relevan;
- tidak ada klaim visual yang melampaui bukti;
- visual konkret digunakan ketika tersedia;
- ilustrasi dan rekonstruksi diberi penanda yang sesuai;
- timing visual selaras dengan VO;
- caption dan grafis mudah dibaca;
- aset memiliki provenance dan status lisensi;
- placeholder belum terselesaikan terlihat jelas;
- hasil render lolos Narrative-Visual Sync Audit.
