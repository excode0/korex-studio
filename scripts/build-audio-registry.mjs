#!/usr/bin/env node
/**
 * Bangun src/lib/audio-data.json dari keadaan aktual:
 * - voSlugs: folder di public/vo yang punya timing.json (+ berkas mp3)
 * - backsound per slug + volume SFX per slug berdasarkan PROFIL JENIS KONTEN.
 *   Kebijakan loudness baru (30 Des 2026, owner): VO selalu paling keras &
 *   jernih. Pengukuran aktual: VO RMS ≈ -25 dBFS (peak -9), sedangkan trek
 *   backsound RMS -11..-25 dBFS dan SFX peak -3..-5 dBFS — volume lama
 *   (backsound 12-30%, SFX 20-40%) terbukti menyaingi VO dan transient SFX
 *   menyakitkan. Target sekarang: keluaran backsound RMS <= -36 dBFS
 *   (gain per-trek dari RMS terukur, lihat TRACK_GAIN), SFX slug 8-17%
 *   dikali gain per-jenis di audio.ts (tick/stamp/gavel extra-atenuasi),
 *   dan berkas SFX sumber sudah dinormalisasi -6 dB.
 *   Mapping channel: timenull = Documentary/Investigation (subgenre misteri /
 *   status belum-terpecahkan = Mystery/Horror), korex = Cinematic Storytelling,
 *   excode = Tech Explainer. Nilai persis di dalam rentang dipilih deterministik
 *   dari hash slug agar bervariasi antar-konten.
 * - VO selalu 100% (volume=1 di scenes.tsx) — tidak diatur di sini.
 * Membaca manifest dari src/content/{channel}/<slug>/lib/manifest.json.
 * Pakai setelah generate-vo: node scripts/build-audio-registry.mjs
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const voBase = join(root, "public/vo");

function slugHash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h;
}
function inRange([lo, hi], frac) {
  return Math.round((lo + frac * (hi - lo)) * 100) / 100;
}

/** Peta slug -> {channel, manifest} dari folder konten. */
const bySlug = new Map();
for (const ch of CHANNELS) {
  const base = join(root, "src/content", ch);
  if (!existsSync(base)) continue;
  for (const slug of readdirSync(base)) {
    const mp = join(base, slug, "lib", "manifest.json");
    if (existsSync(join(base, slug)) && existsSync(mp)) {
      try {
        bySlug.set(slug, { channel: ch, manifest: JSON.parse(readFileSync(mp, "utf8")) });
      } catch { /* manifest tak terbaca dilewati */ }
    }
  }
}

const voSlugs = readdirSync(voBase)
  .filter((d) => existsSync(join(voBase, d, "timing.json")))
  .filter((d) => readdirSync(join(voBase, d)).some((f) => f.endsWith(".mp3")))
  .sort();

/** Gain aman per trek dari pengukuran RMS & bagian terkeras 100ms (30 Des 2026).
 *  Target: RMS keluar <= -38 dBFS dan bagian keras <= -30 dBFS (VO: RMS -25). */
const TRACK_GAIN = {
  "assets/backsound/09-Dark-Scape.mp3": 0.079,
  "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3": 0.084,
  "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3": 0.11,
  "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3": 0.081,
  "assets/backsound/01-Sad-Cinematic-Full-Track.mp3": 0.079,
  "assets/backsound/Cinematic-Piano-Free-No-Copyright-Music-Liborio-Conti-01-Pianomatic.mp3": 0.10,
  "assets/backsound/Cinematic-Piano-Free-No-Copyright-Music-Liborio-Conti-02-Lunaris.mp3": 0.16,
  "assets/backsound/vaitsez-vlog-vlog-beat-642544.mp3": 0.046,
};

const TRACKS = {
  darkScape: "assets/backsound/09-Dark-Scape.mp3",
  pads: "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3",
  washedPiano: "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3",
  beautifulMysterious: "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3",
  sadCinematic: "assets/backsound/01-Sad-Cinematic-Full-Track.mp3",
  pianomatic: "assets/backsound/Cinematic-Piano-Free-No-Copyright-Music-Liborio-Conti-01-Pianomatic.mp3",
  lunaris: "assets/backsound/Cinematic-Piano-Free-No-Copyright-Music-Liborio-Conti-02-Lunaris.mp3",
  vlogBeat: "assets/backsound/vaitsez-vlog-vlog-beat-642544.mp3",
};

function timenullTrack(m, h) {
  const g = m.subGenre ?? "";
  if (/^korupsi|^penipuan|^kejahatan-siber/.test(g)) return TRACKS.pads;
  if (/^terorisme|^kecelakaan/.test(g)) return TRACKS.sadCinematic;
  if (/^misteri/.test(g)) return [TRACKS.beautifulMysterious, TRACKS.washedPiano][h % 2];
  if (/^penculikan/.test(g)) return TRACKS.washedPiano;
  if (/^pembunuhan/.test(g)) return [TRACKS.darkScape, TRACKS.washedPiano][h % 2];
  return TRACKS.darkScape; // drama-pengadilan, kejahatan-terorganisir, lainnya
}

const backsound = {};
const sfxVolume = {};
const profileCount = {};
for (const slug of voSlugs) {
  const entry = bySlug.get(slug);
  if (!entry) continue;
  const { channel, manifest: m } = entry;
  const h = slugHash(slug);
  const fracBg = (h % 1000) / 1000;
  const fracSfx = ((h >>> 3) % 1000) / 1000;
  let profile;
  let file;
  if (channel === "timenull") {
    const mystery = /^misteri/.test(m.subGenre ?? "") || m.status === "belum-terpecahkan";
    profile = mystery
      ? { name: "Mystery/Horror", bgFactor: 1.15, sfx: [0.11, 0.16] }
      : { name: "Documentary/Investigation", bgFactor: 1.0, sfx: [0.09, 0.13] };
    file = timenullTrack(m, h);
  } else if (channel === "korex") {
    profile = { name: "Cinematic Storytelling", bgFactor: 1.1, sfx: [0.11, 0.17] };
    file = [TRACKS.pianomatic, TRACKS.lunaris, TRACKS.sadCinematic, TRACKS.beautifulMysterious][h % 4];
  } else {
    profile = { name: "Tech Explainer", bgFactor: 0.85, sfx: [0.08, 0.13] };
    file = [TRACKS.pads, TRACKS.vlogBeat, TRACKS.lunaris][h % 3];
  }
  const baseGain = TRACK_GAIN[file] ?? 0.08;
  const bgVol = Math.min(0.16, Math.max(0.04, baseGain * profile.bgFactor * (0.92 + 0.16 * fracBg)));
  backsound[slug] = { file, volume: Math.round(bgVol * 100) / 100 };
  sfxVolume[slug] = inRange(profile.sfx, fracSfx);
  profileCount[profile.name] = (profileCount[profile.name] ?? 0) + 1;
}

const data = {
  generatedAt: new Date().toISOString(),
  note: "Digenerate scripts/build-audio-registry.mjs dari public/vo/<slug>/timing.json + channel/subGenre manifest (profil volume Improvement.md). Jangan edit manual — ubah generatornya.",
  voSlugs,
  backsound,
  sfxVolume,
};
writeFileSync(join(root, "src/lib/audio-data.json"), JSON.stringify(data, null, 1) + "\n", "utf8");
console.log(`audio-data.json: ${voSlugs.length} slug VO, ${Object.keys(backsound).length} backsound, ${Object.keys(sfxVolume).length} volume SFX`);
console.log("profil:", profileCount);
