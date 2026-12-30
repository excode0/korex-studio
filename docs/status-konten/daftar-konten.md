# Daftar Status Konten KOREX

Diperbarui: 2026-12-26

## Status terkini (26 Des 2026)

- Terindeks sistem saat ini: **159 konten (53 per channel)** — 9 konten awal + 50 baru per channel.
  TimeNull 50 baru adalah transformasi dari folder arsip `_uploaded` di bawah (tabel historis tetap
  berlaku sebagai catatan upload), Korex/Excode 50 baru adalah konten topik baru per channel.
- Pipeline mutu sebelum render: `npm run editorial:gate` (editorial), `npm run qc` (cue/timeline/kredit),
  `npm run validate` (struktur), `npm run typecheck`. Caption kini statis dan ramping; penekanan warna
  hanya pada angka.
- Tahap unduhan/VO/render oleh pemilik proyek: daftar footage per slot ada di
  `src/content/<channel>/<slug>/assets/DOWNLOAD-LIST.txt` (prioritas 5 slot pertama: 3 autentik
  spesifik subjek + 2 tematik). Taruh berkas sebagai `assets/<slot>.mp4` lalu `npm run footage:check`.

Sumber pemetaan:

- Folder konten: `src/content/timenull/` (in-progress) + `src/content/_uploaded/` (uploaded)
- Hasil render: `out/youtube/*.mp4`
- State upload: `out/youtube/.upload-state.json`

Marka status:

- `UPLOADED` — sudah ada di state upload, MP4 tersedia di `out/youtube/`, dan folder konten tersedia.
- `IN_PROGRESS` — sedang dikerjakan/direview; MP4 yang ada bersifat draft dan belum final/upload.
- `NEXT` — folder konten terdaftar tetapi belum uploaded dan belum masuk daftar in-progress.
- Isolasi folder content uploaded: `src/content/_uploaded/<slug>` (folder kanonik uploaded dipindahkan keluar dari `kriminal`; import registry sudah diperbarui ke path ini).

## Ringkasan

| Status | Jumlah |
|---|---:|
| UPLOADED (arsip lokal, tidak terindeks) | 50 |
| IN_PROGRESS | 9 |
| NEXT | 0 |
| Total folder konten | 59 |
| Terindeks sistem saat ini | 9 (3 per channel) |

## 1) Sudah Uploaded (50)

| # | Slug | Judul | Jadwal (WIB) | Video | MP4 | Folder Konten | Status |
|---:|---|---|---|---|---|---|---|
| 1 | `bernie-madoff-ponzi` | Madoff — Skema Ponzi Terbesar dalam Sejarah | 2026-12-25 07:00 WIB | [HvMEhDk4kPQ](https://youtube.com/shorts/HvMEhDk4kPQ) | 21.5 MB | `src/content/_uploaded/bernie-madoff-ponzi` | [x] UPLOADED |
| 2 | `bjorka-hacker` | Bjorka — Nama yang Menghantui Server Negara | 2026-12-25 11:30 WIB | [m27SjfBY244](https://youtube.com/shorts/m27SjfBY244) | 25.6 MB | `src/content/_uploaded/bjorka-hacker` | [x] UPLOADED |
| 3 | `bom-bali-2002` | Bom Bali — Malam ketika Kuta Berhenti Bernapas | 2026-12-25 15:30 WIB | [MXbWcxi8Tok](https://youtube.com/shorts/MXbWcxi8Tok) | 28.1 MB | `src/content/_uploaded/bom-bali-2002` | [x] UPLOADED |
| 4 | `bom-marriott-ritz-2009` | Bom Marriott & Ritz — Sarapan yang Tak Selesai | 2026-12-25 18:00 WIB | [TJJSNIxlEyA](https://youtube.com/shorts/TJJSNIxlEyA) | 25.9 MB | `src/content/_uploaded/bom-marriott-ritz-2009` | [x] UPLOADED |
| 5 | `boston-marathon-bombing` | Boston Marathon — Garis Finis yang Diledakkan | 2026-12-25 20:30 WIB | [hsPphNnu4Qg](https://youtube.com/shorts/hsPphNnu4Qg) | 31.6 MB | `src/content/_uploaded/boston-marathon-bombing` | [x] UPLOADED |
| 6 | `kasus-duren-tiga-sambo` | Kasus Duren Tiga — 32 Hari Cerita yang Runtuh | 2026-12-26 07:00 WIB | [by_m3mRASOk](https://youtube.com/shorts/by_m3mRASOk) | 35.6 MB | `src/content/_uploaded/kasus-duren-tiga-sambo` | [x] UPLOADED |
| 7 | `angeline-bali` | Engeline Megawe — 25 Hari di Halaman Rumah Sendiri | 2026-12-26 11:30 WIB | [g8vpuK1PSbU](https://youtube.com/shorts/g8vpuK1PSbU) | 41.6 MB | `src/content/_uploaded/angeline-bali` | [x] UPLOADED |
| 8 | `asabri` | Asabri — Dana Prajurit yang Berubah Jadi Saham | 2026-12-26 15:30 WIB | [RGS43qS1aQM](https://youtube.com/shorts/RGS43qS1aQM) | 34.2 MB | `src/content/_uploaded/asabri` | [x] UPLOADED |
| 9 | `breivik-utoya-2011` | Utøya — Pulau yang Dikenang Anak-Anak Norwegia | 2026-12-26 18:00 WIB | [GrwUuQbuuuA](https://youtube.com/shorts/GrwUuQbuuuA) | 22.5 MB | `src/content/_uploaded/breivik-utoya-2011` | [x] UPLOADED |
| 10 | `btk-dennis-rader` | BTK — ‘Bind Them, Torture Them, Kill Them’ | 2026-12-26 20:30 WIB | [kktERWyqmJI](https://youtube.com/shorts/kktERWyqmJI) | 25.5 MB | `src/content/_uploaded/btk-dennis-rader` | [x] UPLOADED |
| 11 | `charles-manson` | Manson — Keluarga yang Membunuh untuk ‘Helter Skelter’ | 2026-12-27 07:00 WIB | [WbW4Ns_xz68](https://youtube.com/shorts/WbW4Ns_xz68) | 26.0 MB | `src/content/_uploaded/charles-manson` | [x] UPLOADED |
| 12 | `christchurch-shootings` | Christchurch — Jumat di Dua Masjid | 2026-12-27 11:30 WIB | [cVlaAaZxbHc](https://youtube.com/shorts/cVlaAaZxbHc) | 23.6 MB | `src/content/_uploaded/christchurch-shootings` | [x] UPLOADED |
| 13 | `db-cooper` | D.B. Cooper — Pria dengan Parasut yang Tak Pernah Kembali | 2026-12-27 15:30 WIB | [ZSLxueYYp7M](https://youtube.com/shorts/ZSLxueYYp7M) | 24.4 MB | `src/content/_uploaded/db-cooper` | [x] UPLOADED |
| 14 | `delphi-murders-richard-allen` | Delphi — Dua Remaja & Jembatan yang Menunggu Keadilan | 2026-12-27 18:00 WIB | [NTyIYkIyJOs](https://youtube.com/shorts/NTyIYkIyJOs) | 22.5 MB | `src/content/_uploaded/delphi-murders-richard-allen` | [x] UPLOADED |
| 15 | `e-ktp-setya-novanto` | e-KTP — Rp 2,3 Triliun dalam Satu Kartu | 2026-12-27 20:30 WIB | [_JeYYFUSJZ8](https://youtube.com/shorts/_JeYYFUSJZ8) | 20.5 MB | `src/content/_uploaded/e-ktp-setya-novanto` | [x] UPLOADED |
| 16 | `el-chapo-sinaloa` | El Chapo — Pria yang Kabur dari Penjara Dua Kali | 2026-12-28 07:00 WIB | [swTOn7CTWRY](https://youtube.com/shorts/swTOn7CTWRY) | 25.2 MB | `src/content/_uploaded/el-chapo-sinaloa` | [x] UPLOADED |
| 17 | `elizabeth-smart` | Elizabeth Smart — 9 Bulan yang Berakhir karena Dua Nama | 2026-12-28 11:30 WIB | [yKXVRjIIWg8](https://youtube.com/shorts/yKXVRjIIWg8) | 30.1 MB | `src/content/_uploaded/elizabeth-smart` | [x] UPLOADED |
| 18 | `ftx-sam-bankman-fried` | FTX — Kerajaan Kripto yang Runtuh dalam Seminggu | 2026-12-28 15:30 WIB | [KcO7DE4WGJk](https://youtube.com/shorts/KcO7DE4WGJk) | 22.2 MB | `src/content/_uploaded/ftx-sam-bankman-fried` | [x] UPLOADED |
| 19 | `gabby-petito` | Gabby Petito — Van di Taman Nasional Terakhir | 2026-12-28 18:00 WIB | [nqH35JboUuU](https://youtube.com/shorts/nqH35JboUuU) | 36.5 MB | `src/content/_uploaded/gabby-petito` | [x] UPLOADED |
| 20 | `golden-state-killer` | Golden State Killer — 44 Tahun Diburu, Satu Nama Terungkap | 2026-12-28 20:30 WIB | [WKx-Nmf1e1k](https://youtube.com/shorts/WKx-Nmf1e1k) | 25.2 MB | `src/content/_uploaded/golden-state-killer` | [x] UPLOADED |
| 21 | `green-river-ridgway` | Green River — Pembunuh Paling Produktif Seattle | 2026-12-29 07:00 WIB | [6_sI6EJviQI](https://youtube.com/shorts/6_sI6EJviQI) | 32.6 MB | `src/content/_uploaded/green-river-ridgway` | [x] UPLOADED |
| 22 | `hambalang` | Hambalang — Stadion yang Tak Pernah Selesai Dibangunkan | 2026-12-29 11:30 WIB | [w7_jzyijEJQ](https://youtube.com/shorts/w7_jzyijEJQ) | 18.0 MB | `src/content/_uploaded/hambalang` | [x] UPLOADED |
| 23 | `idaho-murders-kohberger` | Idaho — Empat Mahasiswa, Satu Malam di King Road | 2026-12-29 15:30 WIB | [rPB716Z7pNs](https://youtube.com/shorts/rPB716Z7pNs) | 28.8 MB | `src/content/_uploaded/idaho-murders-kohberger` | [x] UPLOADED |
| 24 | `indra-kenz-binomo` | Indra Kenz — Raja Investasi yang Menghisap 83.000 Orang | 2026-12-29 18:00 WIB | [guhWTbv6ddo](https://youtube.com/shorts/guhWTbv6ddo) | 24.7 MB | `src/content/_uploaded/indra-kenz-binomo` | [x] UPLOADED |
| 25 | `jack-the-ripper` | Jack the Ripper — Whitechapel 1888 & Misteri Abadi | 2026-12-29 20:30 WIB | [cGAAjckbZZo](https://youtube.com/shorts/cGAAjckbZZo) | 37.1 MB | `src/content/_uploaded/jack-the-ripper` | [x] UPLOADED |
| 26 | `jeffrey-dahmer` | Jeffrey Dahmer — Monster Milwaukee | 2026-12-30 07:00 WIB | [smOpFFifCAY](https://youtube.com/shorts/smOpFFifCAY) | 23.5 MB | `src/content/_uploaded/jeffrey-dahmer` | [x] UPLOADED |
| 27 | `jiwasraya` | Jiwasraya — Tabungan Pensiunan yang Dihisap Pasar Saham | 2026-12-30 11:30 WIB | [lJdjBJGao8E](https://youtube.com/shorts/lJdjBJGao8E) | 17.2 MB | `src/content/_uploaded/jiwasraya` | [x] UPLOADED |
| 28 | `jonbenet-ramsey` | JonBenét Ramsey — Natal yang Tak Pernah Usai | 2026-12-30 15:30 WIB | [WhmJP9UAHGE](https://youtube.com/shorts/WhmJP9UAHGE) | 19.9 MB | `src/content/_uploaded/jonbenet-ramsey` | [x] UPLOADED |
| 29 | `kanjuruhan` | Kanjuruhan — 135 Nyawa di Pintu yang Terkunci | 2026-12-30 18:00 WIB | [FK3bUMLNTyA](https://youtube.com/shorts/FK3bUMLNTyA) | 25.5 MB | `src/content/_uploaded/kanjuruhan` | [x] UPLOADED |
| 30 | `km50-laskar-fpi` | KM 50 — Enam yang Mati di Jalan Tol | 2026-12-30 20:30 WIB | [o65L4o5Rnz0](https://youtube.com/shorts/o65L4o5Rnz0) | 22.3 MB | `src/content/_uploaded/km50-laskar-fpi` | [x] UPLOADED |
| 31 | `kopi-sianida-jessica-wongso` | Kopi Sianida — Cangkir yang Dibawa ke Pengadilan | 2026-12-31 07:00 WIB | [NABRcDFesgs](https://youtube.com/shorts/NABRcDFesgs) | 21.6 MB | `src/content/_uploaded/kopi-sianida-jessica-wongso` | [x] UPLOADED |
| 32 | `lindbergh-kidnapping` | Lindbergh — Bayi yang Hilang dari Rumah di Bukit | 2026-12-31 11:30 WIB | [efy6ncfw7VQ](https://youtube.com/shorts/efy6ncfw7VQ) | 29.5 MB | `src/content/_uploaded/lindbergh-kidnapping` | [x] UPLOADED |
| 33 | `mandalay-bay-las-vegas` | Mandalay Bay — 91 Detik yang Tak Terjelaskan | 2026-12-31 15:30 WIB | [tLXnufFWPl8](https://youtube.com/shorts/tLXnufFWPl8) | 33.9 MB | `src/content/_uploaded/mandalay-bay-las-vegas` | [x] UPLOADED |
| 34 | `marsinah` | Marsinah — Buruh yang Ditemukan di Gubuk | 2026-12-31 18:00 WIB | [b2_T8DNBtpg](https://youtube.com/shorts/b2_T8DNBtpg) | 23.3 MB | `src/content/_uploaded/marsinah` | [x] UPLOADED |
| 35 | `menendez-brothers` | Menendez — Anak Kaya yang Membunuh Orang Tuanya | 2026-12-31 20:30 WIB | [0UjIKc_8jqc](https://youtube.com/shorts/0UjIKc_8jqc) | 23.1 MB | `src/content/_uploaded/menendez-brothers` | [x] UPLOADED |
| 36 | `munir-thalib` | Munir — Racun di Ketinggian 30.000 Kaki | 2027-01-01 07:00 WIB | [Q6AZVpYmEXg](https://youtube.com/shorts/Q6AZVpYmEXg) | 23.1 MB | `src/content/_uploaded/munir-thalib` | [x] UPLOADED |
| 37 | `natalee-holloway` | Natalee Holloway — Malam Terakhir di Aruba | 2027-01-01 11:30 WIB | [opez4abneOo](https://youtube.com/shorts/opez4abneOo) | 22.7 MB | `src/content/_uploaded/natalee-holloway` | [x] UPLOADED |
| 38 | `novel-baswedan` | Novel Baswedan — Air Keras Pukul 05.45 | 2027-01-01 15:30 WIB | [4FYQbMhcHQo](https://youtube.com/shorts/4FYQbMhcHQo) | 21.4 MB | `src/content/_uploaded/novel-baswedan` | [x] UPLOADED |
| 39 | `oj-simpson` | O.J. Simpson — Abad Ini Tidak Akan Melupakan Sidangnya | 2027-01-01 18:00 WIB | [sTQo31z1qNg](https://youtube.com/shorts/sTQo31z1qNg) | 28.6 MB | `src/content/_uploaded/oj-simpson` | [x] UPLOADED |
| 40 | `oklahoma-city-bombing` | Oklahoma City — Gedung Federal yang Diledakkan dari Dalam | 2027-01-01 20:30 WIB | [4_j2ZaHBhAM](https://youtube.com/shorts/4_j2ZaHBhAM) | 28.5 MB | `src/content/_uploaded/oklahoma-city-bombing` | [x] UPLOADED |
| 41 | `pablo-escobar-medellin` | Pablo Escobar — Raja Kokain yang Membeli Negeri | 2027-01-02 07:00 WIB | [MfyAbguxGU0](https://youtube.com/shorts/MfyAbguxGU0) | 37.6 MB | `src/content/_uploaded/pablo-escobar-medellin` | [x] UPLOADED |
| 42 | `penganiayaan-david-ozora` | David Ozora — Koma yang Mengubah Indonesia | 2027-01-02 11:30 WIB | [7kfPJbXrgDI](https://youtube.com/shorts/7kfPJbXrgDI) | 15.0 MB | `src/content/_uploaded/penganiayaan-david-ozora` | [x] UPLOADED |
| 43 | `rafael-alun-gratifikasi` | Rafael Alun — Tas Mewah yang Membuka Brankas | 2027-01-02 15:30 WIB | [Xx3RT3srGeg](https://youtube.com/shorts/Xx3RT3srGeg) | 21.8 MB | `src/content/_uploaded/rafael-alun-gratifikasi` | [x] UPLOADED |
| 44 | `scott-peterson` | Scott Peterson — Laci yang Tak Pernah Pulang | 2027-01-02 18:00 WIB | [vAs6A1wJZh8](https://youtube.com/shorts/vAs6A1wJZh8) | 22.5 MB | `src/content/_uploaded/scott-peterson` | [x] UPLOADED |
| 45 | `ted-bundy` | Ted Bundy — Wajah Tampan yang Membunuh 30 Perempuan | 2027-01-02 20:30 WIB | [gTMHsEGA_XQ](https://youtube.com/shorts/gTMHsEGA_XQ) | 24.8 MB | `src/content/_uploaded/ted-bundy` | [x] UPLOADED |
| 46 | `tokyo-sarin-ochida-1995` | Tokyo Sarin — Gas Saraf di Kereta Bawah Tanah | 2027-01-03 07:00 WIB | [kmDTlfAXJz4](https://youtube.com/shorts/kmDTlfAXJz4) | 34.9 MB | `src/content/_uploaded/tokyo-sarin-ochida-1995` | [x] UPLOADED |
| 47 | `unabomber` | Unabomber — 17 Tahun Bom & Satu Manifesto | 2027-01-03 11:30 WIB | [cpp--lKMVlM](https://youtube.com/shorts/cpp--lKMVlM) | 29.2 MB | `src/content/_uploaded/unabomber` | [x] UPLOADED |
| 48 | `vina-cirebon` | Vina Cirebon — Delapan Terpidana, Satu Nama Diburu | 2027-01-03 15:30 WIB | [4b_bRIDD6hQ](https://youtube.com/shorts/4b_bRIDD6hQ) | 33.6 MB | `src/content/_uploaded/vina-cirebon` | [x] UPLOADED |
| 49 | `yuyun-eka-bengkulu-2016` | Yuyun & Eka — Dua Anak, Satu Kebun Sawit | 2027-01-03 18:00 WIB | [YC2bxhnLLEo](https://youtube.com/shorts/YC2bxhnLLEo) | 37.5 MB | `src/content/_uploaded/yuyun-eka-bengkulu-2016` | [x] UPLOADED |
| 50 | `zodiac-killer` | Zodiac — Surat yang Tak Pernah Tertangkap | 2027-01-03 20:30 WIB | [qy86FhuexM0](https://youtube.com/shorts/qy86FhuexM0) | 24.7 MB | `src/content/_uploaded/zodiac-killer` | [x] UPLOADED |

## 2) Sedang Dikerjakan / Menunggu Review (9)

| # | Slug | Judul | MP4 Draft | State Upload | Status |
|---:|---|---|---|---|---|
| 1 | `timah-harvey-moeis` | Timah — Dari 6,5 Tahun ke 20 Tahun | 20.6 MB | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 2 | `duta-palma-surya-darmadi` | Duta Palma — Vonis Naik, Rp 39,7 T Hilang | 20.0 MB | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 3 | `bts-4g-johnny-plate` | BTS 4G — Sinyal yang Tak Pernah Tiba | 19.3 MB | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 4 | `great-blue-hole` | Great Blue Hole — Lubang Biru Raksasa di Laut Karibia | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 5 | `pohon-tertua-dunia` | Methuselah — Pohon Tertua di Dunia | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 6 | `danau-baikal` | Danau Baikal — Danau Terdalam di Bumi | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 7 | `qr-code` | QR Code — Tiga Kotak yang Mengubah Segalanya | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 8 | `gps-jam-angkasa` | GPS — Jam Atom di Langit | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |
| 9 | `cara-kerja-cd` | Cara Kerja CD — Musik dari Cahaya | - (handle placeholder) | belum final/upload | [~] IN_PROGRESS — REVIEW |

Catatan: konten di atas sedang direview visual. Jangan render final/upload sebelum approve.

## 3) Selanjutnya / NEXT

Tidak ada. Folder fisik: 50 `UPLOADED` (arsip `_uploaded`, tidak terindeks) + 9 `IN_PROGRESS` (3 Time Null + 3 Korex + 3 EXCODE). Sistem saat ini hanya mengindeks 9 konten aktif.

## Verifikasi

- Semua 50 slug `UPLOADED` memiliki folder di `src/content/_uploaded/` dan MP4 di `out/youtube/`.
- Tidak ada entry di `.upload-state.json` yang tidak memiliki folder konten.
- Daftar `NEXT` kosong karena registry/folder konten saat ini hanya berisi 59 kasus.
- Folder content yang sudah uploaded sudah dipindahkan ke `src/content/_uploaded/`; konten aktif kriminal kini berada di folder channel `src/content/timenull/`.
