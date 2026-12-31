# Karakter Channel & Format Speechify

Sintesis dari kontrak channel (`src/content/<channel>/README.md`) + implementasi kode terkini.
Bila dokumen lama dan kode berbeda, **kode menang** (kasus nyata dicatat di §5).

## 1. Tiga channel sepintas

| | TimeNull | Korex | EXCODE |
|---|---|---|---|
| Tagline | Beyond Time. Beyond Reality. | Karena Dunia Penuh Cerita. | Technology · Explained · Simply. |
| Fokus | Kasus kriminal, bawah tanah, misteri, jejak digital — investigatif, dingin, bertanggung jawab | Fakta unik, sains, sejarah, alam, psikologi — hangat, ringan, sinematik | Cara kerja teknologi: AI, software, hardware, jaringan, keamanan |
| Palet (Locked) | Ink `#0B0A12`, panel `#16131F`, ivory `#F2EFE9`, ungu `#9B7BF0/#C9B8FF`, kertas dossier lavender `#E8E3F2` — **dilarang amber/orange** | Deep Navy `#1F2E48`, Soft Flame `#EA7D5B`, Warm Cream `#F8E9D5`, Muted Coral `#D17D6B` | Crimson `#E51B2B`, Near Black `#09090B`, Charcoal `#18181B`, Off White `#F5F5F5`, Electric Blue `#278BFF` (data/telemetri saja) |
| Tipografi | Headline **serif**, label/timestamp mono, aksen mesin-tik hanya di artefak dossier | Display sans tebal, subjudul medium, mono ringan metadata | Display sans tebal, mono untuk metadata/kode/label teknis |
| Canvas | Gelap noir (`grid` backdrop), transisi `dip-to-black`, kamera slow-push | Terang cream (`halftone`) default; navy penuh boleh untuk tema malam/laut/reveal — transisi `hard-cut` | Gelap teknis (`scanlines`), transisi `hard-cut` |
| Motif hero (seed per slug) | evidence board, doc stack, route, magnifier | timeline, magnifier, waveform, evidence board | network, waveform, timeline, magnifier |
| Profil sound | Documentary 15–20% / SFX 20–30% (misteri: 20–30% / 25–40%) | Cinematic 20–25% / 25–40% | Tech 12–20% / 20–35% |

Sumber teknis: `src/content/<channel>/theme.ts` (`getArtDirection(c)` — variasi per slug dari seed slug+subGenre) dan `ui.tsx` tiap channel.

## 2. Narasi per channel

Semua: hook cold-open ≤15 kata dalam 1–3 detik, tanpa basa-basi pembuka dan tanpa pertanyaan datar; konteks disisipkan saat dibutuhkan; **1 fokus visual + 1 anchor pendek per layar** (jangan menumpuk teks VO di layar); maksimal 3 menit.

- **TimeNull** — *Calm Investigative Cold-Open*: mulai dari anomali (angka/jam/celah pengawasan), pisahkan tegas fakta vs dugaan dalam kalimat (“Menurut berkas dakwaan…”), hormati korban, jangan agungkan pelaku, jangan beri instruksi kejahatan. Ritme: anomali → anchor kasus → evidence trail → reveal/beban terbuka → **SUMBER visual**.
- **Korex** — teman cerdas bercerita: kontradiksi/scala visual yang menghidupkan imajinasi, sebab-akibat alami, larangan klise berulang (“Ternyata…”, “Nah, yang menarik…”). Ritme: hook → setup cepat → discovery beats → revelation & echo → **SUMBER**.
- **EXCODE** — engineer bercerita ke teman: klaim tajam/kontradiksi, eskalasi kausal (“Masalahnya… Begitu data masuk… Akibatnya…”), analogi fisik tanpa memelintir fakta. Ritme: hook → stakes → mechanism escalation → reveal & payoff → **SUMBER**.

Struktur bab baku di kode: `prolog` (hook) → `bab-1..N` → `vonis` (TimeNull/Korex) → `sesudahnya` → `sumber` (wajib terakhir, berisi daftar rujukan; micro-credit 1 baris berjalan di chrome).

## 3. Visual per channel

Prinsip bersama: art direction **Locked** (palet, tipografi, caption, isolasi folder) vs eksekusi **Unlocked** (layout wajib variasi per konten/scene — layout identik antar-konten ditolak gate). Ilustrasi selektif: diagram hanya bila menjelaskan mekanisme yang tak terlihat di footage. Footage/foto asli subjek selalu didahulukan; placeholder berlabel bila belum ada (bukan foto salah subjek).

- **TimeNull** — *Noir Archival Investigation*: footage full-bleed lebih dulu dengan wash ink+ungu, tipografi serif tajam; kertas dossier lavender + stempel vonis (`PUTUSAN`/`MASUK BERPROSES`/`BELUM TERUNGKAP` sesuai status) hemat (1–2 beat kunci). Implementasi kini: bab berfoto memakai pola Duta Palma (full-bleed + panel diagram bawah bab ganjil, caption sebagai narasi layar).
- **Korex** — *Warm Editorial*: footage sebagai bingkai editorial besar di kanvas terang (bukan full-bleed tepi-ke-tepi, agar chrome terang tetap terbaca), diagram panel bawah, SVG menempel ke objek footage. Tema mengikuti topik: megah untuk antariksa, organik untuk alam.
- **EXCODE** — *Hybrid Cinematic Tech Documentary*: dua keluarga — full-bleed+scrim untuk footage subjek, side-by-side untuk bedah mekanisme; panel diagram kini tampil di **semua** bab. Caption (`>` crimson) dan telemetri biru menempel ke footage, bukan kotak terpisah.

Caption VO per channel: blok gelap terpusat (TN serif, KO pill navy kapital, EX charcoal rata-kiri berprompt `>`), 1–2 baris, highlight warna hanya angka.

## 4. Format Speechify (repo ini)

Generator: `scripts/generate-vo.ts` (`npx tsx scripts/generate-vo.ts <slug>|--all [--voice=senja] [--force]`, resumable).

**Request** — `POST https://api.speechify.ai/v1/audio/speech`, header `Authorization: Bearer <token>`:

| Field | Nilai repo |
|---|---|
| `input` | Teks unit (lihat pemetaan unit di bawah) |
| `voice_id` | Default `senja` (flag `--voice`) |
| `model` | `simba-3.5` |
| `language` | `id-ID` |
| `audio_format` / `output_format` | `mp3` / `mp3_24000_128` |
| `options` | `text_normalization: true`, `loudness_normalization: true` |

**Response** yang dipakai: `audio_data` (base64 → mp3), `billable_characters_count` (biaya per karakter input), `speech_marks.chunks[]` = `{value, start_time, end_time, start, end}` per potongan ucapan, dan `speech_marks.end_time` = durasi audio unit (ms).

**Persistensi per unit** (`src/content/<channel>/<slug>/assets/vo/` + salinan render `public/vo/<slug>/`):
`<unit>.mp3`, `<unit>.marks.json` (`{words:[{text,startMs,endMs,startChar,endChar}], durationMs}`), `cache.json`, `timing.json` (gabungan semua unit: durationMs, pauseAfterMs, chapterDurationMs, wordCount, billable).

**Pemetaan unit** (dari `chapters.json`): `prolog`=hook utuh, `bab-N`=`lines.join(" ")`, `vonis`, `sesudahnya`. Bab **sumber tidak bersuara**.

**Durasi bab** = `speech_marks.end_time` + jeda eksplisit per jenis: prolog 600 ms, chronology 800 ms, verdict 1000 ms, aftermath 800 ms, unit terakhir 0. Caption bukan estimasi: chunk dipetakan ke word-marks asli via offset karakter (`src/lib/timing.ts` ← `src/lib/vo-registry.json`); durasi bab render dari `src/lib/vo-durations.json`. Registry diperbarui otomatis tiap generate per slug, atau penuh via `node scripts/build-vo-registry.mjs`.

**Cache & kuota**: kunci cache `sha256(text|voice|model|language)` — teks sama tidak memanggil API ulang kecuali `--force`. Token dibaca dari semua `EX_SPEECHIFY_TOKEN[_N]`/`SPEECHIFY_API_KEY[_N]` (env + `.env`, dedupe nilai, tidak pernah dicetak); bila satu key kena limit (HTTP 401/402/403/429/503 atau pesan rate/quota), request yang sama **berotasi otomatis** ke key berikutnya.

**Catatan isi marks**: koordinat `start/end` adalah indeks karakter **teks yang dikirim** (bukan teks ternormalisasi hasil ucapan) — aman untuk pemetaan caption. Satu chunk marks kadang berisi beberapa kata sekaligus; batas chunk di tengahnya diinterpolasi proporsional per karakter. Teks unit digabung dengan satu spasi antarbaris — teks `lines` pada runtime harus reproduksi persis agar hash FNV-1a cocok (terverifikasi: 3.838/3.838 unit cocok).

## 5. Catatan drift dokumen lama → implementasi kini

- README channel lama masih menulis VO “direkam user / AI tidak membuat TTS”. **Implementasi kini: VO Speechify penuh untuk 540/540 konten** (unit bernarasi lengkap, terverifikasi berkas per unit); patokan tempo kata/menit di dokumen lama hanya konteks riset — durasi nyata selalu dari VO.
- Aturan lama “diagram tidak wajib tiap scene”: implementasi EXCODE kini menampilkan diagram tiap bab secara sadar (kebutuhan edukasi teknis), sedangkan TimeNull/Korex tetap selektif (umumnya bab ganjil).
- Video footage asli tetap manual oleh pemilik (`assets/<chapterId>.mp4` → `npm run footage:check`); foto subjek dipanen AI dengan penjaga relevansi — foto salah subjek ditolak walau tampil “ada”.
