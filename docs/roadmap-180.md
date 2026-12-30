# Roadmap menuju 180 konten per channel

Status Batch M selesai: TimeNull 180, Korex 180, EXCODE 180 (total 540) — TARGET TERCAPAI.
Sinkronisasi VO→caption SELESAI (semua gerbang + build lulus): durasi bab render kini dari audio asli Speechify (`src/lib/vo-durations.json` via `audioDurationSec` di story.ts), dan `chunkStarts` di `src/lib/timing.ts` memetakan awal tiap chunk ke word-marks asli (`src/lib/vo-registry.json`, format string angka `ms`/`cs` + sentinel; dibangun `scripts/build-vo-registry.mjs`, diperbarui per slug oleh `scripts/generate-vo.ts`). Verifikasi korpus penuh: 3.838/3.838 unit cocok hash, 0 mismatch durasi, 0/122.378 kata meleset chunk; drift lama rata-rata 0,58 dtk (maks 6,67 dtk). Batas chunk di tengah mark multi-kata diinterpolasi proporsional per karakter. Manifest diregenerasi (`timingSource: "audio"`).
Video footage DIPERINTAHKAN TITIP DULU oleh pemilik: tidak ada panen video baru; yang sudah terunduh dibiarkan apa adanya (TimeNull 57 klip/25 konten, Korex 1, EXCODE 0), pemilik menambah manual bila perlu. Review dioptimalkan ringan: katalog channel kini DTO server-side (`src/lib/card-data.ts`, label di `src/lib/labels.ts`) dan halaman preview server component + wrapper client kecil (`PreviewRoom`) — First Load JS channel 974KB→108KB, preview 2,61MB→108KB (chunk player lazy). Keputusan render menunggu hasil review pemilik.
Output render per channel: video final kini di `out/time-null/`, `out/korex/`, `out/excode/` (helper `videoRelPath` di `src/lib/youtube.ts`); render lama di `out/youtube/` dimigrasi otomatis saat `render-all.ts` dijalankan (legacy tetap dihormati sebagai sudah-ada). Lanjutkan render tanpa menimpa: `npm run render:youtube` (resume otomatis), per channel `--channel=korex`, per slug `--only=slug1,slug2`; `--force` hanya untuk render ulang paksa. Metadata upload (`.md` + `.upload-state.json`) tetap di `out/youtube/`.
Improvement.md diterapkan (semua gerbang + build + still sampel lulus): registry audio dibangun ulang untuk 540 konten (`scripts/build-audio-registry.mjs`) dengan profil volume per jenis — Documentary/Investigation bg 15-20%/SFX 20-30% (TimeNull; misteri/belum-terpecahkan = Mystery/Horror 20-30%/25-40%), Cinematic Storytelling 20-25%/25-40% (Korex), Tech Explainer 12-20%/20-35% (EXCODE), VO tetap 100%; sebelumnya registry hanya memuat 53 slug sehingga VO/backsound/SFX diam pada 487 konten. Bug DEBUG pada TNFootagePlate dibuang. Pola bab Duta Palma diterapkan via `scripts/transform-layouts-duta.py` ke konten berfoto (TN 97 + KO 147 + EX 48 fullbleed; EX side-by-side 47 dibersihkan dari baris narasi besar), lalu keunikan layout dipulihkan 180/180 per channel (`scripts/fix-layout-uniqueness.py`) setelah gate menangkap tabrakan awal.
Batch M penutup (selesai, semua gerbang lulus): TN Albright, Wayne Williams, McVeigh; KO beo Alex, kura Harriet, bambu massal, lumba echolocation, belalang sembah, hantu gudang jantung, pari manta; EX driver LED, exhaust fan, timbangan pegas, LAN RJ45, adaptor switching, hair dryer, chainsaw, microSD NAND, imobilizer motor, repeater WiFi, lampu emergency. File sumber memakai sufiks _m1.
Status download aset (dihentikan atas instruksi pemilik untuk menyelesaikan konten dulu; dilanjutkan setelah 180 tercapai): foto Commons via scripts/massgen/harvest_photos.py — TimeNull selesai (376 item), Korex parsial (317 berkas, sampai paus-sperma-tidur-vertikal), EXCODE belum dikerjakan; video via harvest_footage.py Commons-only (env HARVEST_NO_ARCHIVE=1, fallback archive.org dinonaktifkan karena hasil uji berupa kartun tidak relevan) — belum dijalankan penuh, 0 mp4 di assets saat ini; file uji kartun platipus 17MB telah dihapus. Disk bebas tersisa ~14 GB.
Batch L (selesai, semua gerbang lulus): TN Baumeister, Eyler, Rhoades, Rafferty, Buziak, Sharer, Rolling, Wallace, Heaulme, Lee Chun-jae; KO beruang madu, hiu gergaji, kantong semar, katak kaca, rockhopper, lebah tukang kayu, orca budaya, tuatara, coelacanth, moa; EX oven elemen, neon ballast, weker pegas, koaksial 75 ohm, antena Yagi, touchpad kapasitif, webcam array, NVMe vs SATA, dimmer TRIAC, solder timah. File sumber memakai sufiks _l1. Batch penutup berikutnya: TN 3 + KO 7 + EX 11 agar tepat 180/channel, lalu download aset dilanjutkan sesuai instruksi pemilik.
Batch K (selesai, semua gerbang lulus): TN Breivik, Tarrant, Katherine Knight, Allan Legere, Kuklinski, Bonin, Woodfield, Watts, Mullin, Sobhraj; KO gajah infrasonik, harimau tiga meter, gabus snakehead, pohon ek hotel spesies, Titanomyrma fosil, otak paus sperma 8kg, ngengat Atlas, tupai terbang patagium, Venus flytrap, gurita cincin biru; EX vacuum siklon, blender vortex, pompa galon elektrik, kunci U sepeda, karburator, speedometer reed, drone brushless ESC, pompa ban piston, Thunderbolt satu colokan, relai elektromagnetik. File sumber memakai sufiks _k1. Rencana penutup: Batch L 10/channel lalu Batch M penutup TN 3 + KO 7 + EX 11 agar tepat 180/channel.
Batch J (selesai, semua gerbang lulus): TN Honka, Petiot, Haigh, Kiss, Cullen, Genene Jones, Swango, MacDonald, Durst, Peterson; KO semut tentara, makaw hyacinth, katak terbang Wallace, eukaliptus pelangi, kuda nil tabir surya, singa surai hitam, lobster negligible senescence, kakapo, larva harimau pitfall, beluga kanari laut; EX mesin jahit, galon gravitasi, load cell timbangan, speaker voice coil, kalkulator solar, pompa sentrifugal, derailleur sepeda, proteksi surge MOV, jam quartz 32768, cartridge ROM pin emas. File sumber memakai sufiks _j1. Batch J lulus tanpa tweak layout dan tanpa duplikat slug.
Batch I (selesai, semua gerbang lulus): TN Grossmann, Powers, Landru, Besnard, Barfield, Sada Abe, Christie, Rimaru, Behram, Pichushkin; KO hantu salju, lemur berjemur, salamander raksasa, titan arum, Adelie batu, grizzly Brooks, kumbang dung Bima Sakti, lumba senyum palsu, semut penenun, mudskipper; EX spiral nichrome, radiator termostat, dinamo sepeda, joystick potensio, sensor parkir ultrasonik, Qi wireless, heatsink CPU, gembok kombinasi, fotokopi xerografi, pentil Presta. File sumber memakai sufiks _i1.
Pelajaran Batch I: bab dengan 2 baris narasi wajib dilengkapi ke 3 (Christie); fragmen placeholder di generator wajib dibersihkan sebelum jalan; dua pasang layout identik dipecah via tweak headline.
Batch H (selesai, semua gerbang lulus): TN Onoprienko, Cianciulli, Magnotta, Griffiths, Ryan Jombang, Bobby Joe Long, Gerald Stano, Mark Lundy, Ivan Milat, William Lee Suff; KO semut peluru, shoebill, Turritopsis abadi, katak Goliath, penguin gentoo, baobab, laba Darwin, kolibri mundur, tardigrade, beruang kutub bulu transparan; EX kompor induksi, setrika uap, bor torsi, serat optik, lift kontra, eskalator, kunci solenoid, gimbal 3 sumbu, proyektor DLP, dongle tetikus. File sumber memakai sufiks _h1 agar tidak menimpa topics_*_h.json lama.
Pelajaran Batch H: URL sumber wajib https (http://dc.state.fl.us tertangkap validator); 3 pasang layout identik dipecah via tweak headline anggota baru.
Batch G (selesai, semua gerbang lulus): TN Robert Maudsley, Masumi Hayashi, Yang Xinhai, Moses Sithole, John Bunting, Paul Bernardo, Lonnie Franklin, Baekuni, Kaoru Kobayashi, Stephen Port; KO tikus telanjang, unta mata besar, belut listrik 860V, General Sherman, penguin kaisar, kumbang badak 850x, rafflesia, kakatua Snowball, axolotl, kunang-kunang; EX termokopel kompor, ketel bimetal, remote inframerah, HDMI EDID, inkjet nozzle, siklus baterai laptop, sensor PIR, mode samaran, switch mekanik, kalibrasi kompas ponsel.
Catatan: topics_korex_g.json dan topics_excode_g.json Batch A lama tertimpa file Batch G (konten Batch A tetap ter-build dan terregistrasi di disk; loader hanya memuat topik yang belum terbangun). Satu pasang layout identik (unta vs superkoloni) dipecah via tweak headline.
Batch F (selesai, semua gerbang lulus): TN Peter Tobin, Steve Wright, Levi Bellfield, Mikhail Popkov, Sergey Tkach, Yoo Young-chul, Tsutomu Miyazaki, Pedrinho Matador, Ahmad Suradji, Patrice Alègre; KO berang pegang tangan, kanguru tak mundur, koala sidik jari, jerapah jantung, rayap jamur termitarium, paus sperma tidur vertikal, pelatuk lidah, rubah kutub ganti bulu, katak kayu beku, cumi raksasa mata besar; EX mesin cuci, kulkas kompresor, microwave magnetron, rice cooker bimetal, kipas motor induksi, QRIS, ATM, sinyal lift Faraday, power bank aman, enkripsi disk penuh.
Pelajaran Batch F: satu pasang layout identik (Yoo vs O.J. Simpson hasil seed sama) dipecah via tweak ukuran headline; pola kurung viz berulang (LY flat `])`, BN berakhir `)`) dijaga dengan helper + fix_ly.
Batch E (selesai, semua gerbang lulus): TN David Parker Ray, Randy Kraft, Cameron Hooker/Colleen Stan, Richard Speck, Charles Whitman, Brenda Spencer, Menendez vonis ulang 2025, Gypsy Rose Blanchard, Casey Anthony, O.J. Simpson; KO platipus listrik, tarian waggle, ikan angler, ginkgo, kiwi, semut api rakit, unta punuk lemak, teripang eviserasi, kumbang bombardier, wombat kubus; EX AC pendingin, baterai latar wakelock, autofill, fotografi malam komputasi, eSIM, PPG jam pintar, layar 120Hz LTPO, charger USB-PD, dark web vs deep web, wake word asisten suara.
Pelajaran Batch E: viz kini dibangun helper fungsi (PH/BN/ST/FL/LY/BR/SP/V) — data flat LY berakhir `])` tunggal, data berpasangan ST/FL/BR berakhir `]])`; skrip `fix_ly.py` di temp memperbaiki kelebihan kurung LY secara generik. `lumba-lumba-tidur-separuh` sudah ada di korpus lama (diganti wombat). Dua pasang layout identik hasil salinan seed dipecah dengan tweak ukuran headline satu konten.
Batch D (selesai, semua gerbang lulus): TN Beltway sniper, Gilgo Beach/Heuermann, Dean Corll, Arthur Shawcross, Juana Barraza, Albert Fish, Peter Kürten, Fritz Haarmann, Carl Panzram, Joel Rifkin; KO es berbunyi, navigasi bintang burung, jaringan mikoriza, salju berkilau, semut Atta, kuda laut jantan hamil, Cher Ami, menguap menular, katak panah racun, burung hantu leher putar; EX autentikasi dua faktor, algoritma pencarian, kecerahan otomatis, open source, barcode supermarket, WiFi ramai, Bluetooth, keyboard prediksi, mode pesawat, jaringan temukan perangkat.
Pelajaran Batch D: slug jangan pernah diawali angka (identifier TS tidak valid — `2fa-...` harus jadi `autentikasi-dua-faktor-2fa`); cek duplikasi slug terhadap folder lama sebelum build (`gurita-tiga-jantung` sudah ada dari korpus awal).
Batch C (selesai, semua gerbang lulus): TN In Dragon, Nanang Gimbal, Jasaman Girsang, Israel Keyes, Robert Hansen, Dennis Nilsen, Harold Shipman, Luis Garavito, Pedro López, Robert Pickton; KO chimaera CSIRO, CRISPR-Cas12a2, Paradoks Olbers, bintang berkelip, lyrebird, refleks bersin fotik, pasir bernyanyi, meander sungai, migrasi monarch, tinnitus; EX izin lokasi, bitrate adaptif, WebSocket vs polling, edge computing, NTP, E2EE pesan, VPN melambat, liveness biometrik, e-passport chip, pemblokir iklan.
Catatan generator: authoring batch baru pakai skrip Python helper (dict -> json.dump) agar nesting milestones/verdict selalu benar; pola flat di file TN-C lama sudah dinormalisasi via skrip fix_flat/fix_verdict di temp sesi.

## Cara menambah per batch (pola tetap, jangan improvisasi urutan)

1. Riset web per topik (status hukum/fakta terkini; TN wajib sumber primer/berita kredibel).
2. Tulis topik ke `scripts/massgen/topics_<channel>_<huruf>.json` (format sama seperti file topics yang ada:
   milestones bersarang `[chapter, dateLabel, headline, [3 lines], art, [highlights]]`, hook kalimat
   pertama ≤15 kata berisi angka/kontras, sumber ≥3 https).
3. Bangun tanpa unduhan HTTP (placeholder sesuai instruksi pemilik):
   `MASSGEN_NO_DOWNLOAD=1 python scripts/massgen/engine.py <korex|excode|timenull-new>`
   Engine melewati slug yang manifest-nya sudah ada, jadi aman diulang.
4. `npm run footage:prepare` → `python scripts/massgen/regen_readmes.py` →
   `python scripts/massgen/upgrade_story.py` → `python scripts/massgen/engine.py register`
5. Verifikasi: `npm run validate`, `npm run editorial:gate`, `npm run qc`, `npm run qa:visual`, `npm run typecheck`.
   Perbaiki FAIL gate pada batch yang sama sebelum lanjut batch berikut.
6. Layout konten baru otomatis bervariasi (salin contoh se-varian + jitter per slug) — jangan buat layout identik baru.

## Pool topik berikutnya (sudah terverifikasi ada di korpus riset 2026 / evergreen kuat)

### TimeNull (kasus nyata terdokumentasi; cek status hukum per topik sebelum menulis)
- Kasus Indonesia: vonis mati In Dragon (Nia Kurnia Sari, Padang Pariaman, 2025);
  pembunuhan Simalungun warisan tanah (vonis 20 tahun, Des 2025); Nanang Gimbal Sandy Permana (vonis 12 tahun, 2025).
- Internasional historis: Ted Kaczynski (Unabomber — cek belum ada di korpus), Israel Keyes,
  Robert Hansen (Alaska, wafat 2014), Joseph DeAngelo/Golden State Killer (sudah ada — jangan duplikat),
  Dennis Nilsen (Inggris, wafat 2018), Harold Shipman (Inggris, wafat 2004),
  Pedro López (Kolombia, nasib akhir tak terkonfirmasi — tulis hati-hati), Luis Garavito (Kolombia, wafat 2023).
- Korupsi/kejahatan terorganisasi Indonesia yang belum ada: cek daftar kasus di manifest lama sebelum menulis.

### Korex (temuan 2026 + evergreen)
- Monyet bibir oranye Kongo (sudah masuk batch B), vaksin mRNA flu (sudah), Artemis II (sudah),
  peta bawah es Antarktika (sudah), zeptoverse LHC (sudah), bakteri ST-3 (sudah).
- Evergreen berikutnya: mengapa langit malam gelap (paradoks Olbers), ilusi Bulan (sudah masuk),
  suara paus (sudah), regenerasi bintang laut (sudah), superkoloni semut (sudah).
- Kandidat baru: spesies hiu hantu chimaera CSIRO 2026; CRISPR-Cas12a2 pembunuh sel kanker 2026;
  vaksin mRNA flu lanjutan; batu bintang/Pycnopodia; burung pembohong (lyrebird peniru);
  mengapa kita bersin saat melihat cahaya terang (photic sneeze reflex); pohon bristlecone (hati-hati: tema pohon tertua sudah ada — ambil sudut berbeda atau lewati).

### EXCODE (tren 2026 + keamanan terapan)
- Sudah masuk: GPT-6.3 Astra demo PIN, Claude Duet, Nano Banana 3, Transcribe Live, Griffin, Dots, voice cloning, computer use.
- Kandidat: passkey lanjutan (sudah), prompt injection (sudah), SSH (sudah), antivirus (sudah), spam filter (sudah).
- Berikutnya: cara kerja passkey sync antarperangkat; mengapa streaming memilih bitrate (adaptif);
  cara kerja WebSocket vs polling; apa itu edge computing di luar CDN; mengapa aplikasi minta izin lokasi;
  cara kerja CAPTCHA perilaku (sudah ada CAPTCHA dasar — sudut berbeda); jam NTP dan sinkronisasi waktu;
  enkripsi ujung-ke-ujung di pesan (E2EE) kerja sinyal; mengapa VPN memperlambat; deteksi deepfake lanjutan.

## Aturan keras batch berikutnya
- Jangan duplikasi slug/topik yang sudah ada (cek `src/content/<channel>/` dulu).
- Hook kalimat pertama ≤15 kata, ada angka atau kontras; hindari pembuka terlarang README.
- TN: pisahkan fakta terverifikasi, dakwaan, pengakuan, dan yang masih berjalan — status hukum ditulis eksplisit.
- Tanpa unduhan HTTP oleh AI: placeholder + `assets/README.txt` (format wajib) + `DOWNLOAD-LIST.txt` tetap.
- Setiap batch wajib lulus validate/gate/qc/qa/typecheck sebelum batch berikut dimulai.
