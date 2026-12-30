/**
 * Registri AUDIO produksi — satu-satunya tempat mapping slug -> berkas audio.
 *
 * VO: public/vo/<slug>/<chapterId>.mp3 (hasil scripts/generate-vo.ts, voice senja).
 *     ChapterId mengikuti buildChapters(): prolog, bab-1..5, vonis, sesudahnya.
 *     Bab sumber tidak bersuara (backsound fade-out).
 * Backsound: public/assets/backsound/*.mp3 — di-loop, volume per slug dari
 *     profil jenis konten (Improvement.md): timenull Documentary/Mystery,
 *     korex Cinematic, excode Tech Explainer (lihat build-audio-registry.mjs).
 * SFX: public/assets/sfx/*.mp3 — cue per bab dari SFX_CUES / generik di bawah,
 *     volume per slug juga dari profil yang sama (sfxVolumeFor). VO selalu 100%.
 *
 * Slug di luar registri ini = tanpa trek audio (render senyap seperti sebelumnya),
 * karena berkas VO-nya belum digenerate. Jangan daftarkan slug sebelum mp3 ada.
 */
export interface BacksoundSpec {
  file: string;
  /** Volume puncak 0..1 di bawah VO. */
  volume: number;
}

/**
 * Data generated (scripts/build-audio-registry.mjs): daftar slug ber-VO,
 * backsound + volume SFX per profil jenis konten untuk SEMUA konten ber-VO.
 * Tiga konten dossier di bawah mempertahankan pilihan manual mereka
 * (ditulis setelah data agar menang).
 */
import audioData from "./audio-data.json";

const GENERATED_BACKSOUND = (audioData as { backsound?: Record<string, BacksoundSpec> }).backsound ?? {};
const GENERATED_VO = (audioData as { voSlugs?: string[] }).voSlugs ?? [];
const GENERATED_SFX_VOLUME = (audioData as { sfxVolume?: Record<string, number> }).sfxVolume ?? {};

export const BACKSOUND: Record<string, BacksoundSpec> = {
  ...GENERATED_BACKSOUND,
  // Drone investigatif gelap — bab 1-6; diputar di bawah VO sambo.
  "kasus-duren-tiga-sambo": {
    file: "assets/backsound/09-Dark-Scape.mp3",
    volume: 0.08,
  },
  // Piano sinematik sedih — register memorial untuk Engeline.
  // Volume diturunkan 30 Des 2026 mengikuti kebijakan loudness baru (VO dominan).
  "angeline-bali": {
    file: "assets/backsound/01-Sad-Cinematic-Full-Track.mp3",
    volume: 0.08,
  },
  // Pad prosedural — nada kantor/pengadilan untuk perkara dana pensiun.
  asabri: {
    file: "assets/backsound/Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3",
    volume: 0.08,
  },
};

/** Slug yang VO-nya sudah ada di public/vo/<slug>/. */
export const VO_SLUGS = new Set<string>([...GENERATED_VO, ...Object.keys(BACKSOUND)]);

export function voFile(slug: string, chapterId: string): string {
  return `vo/${slug}/${chapterId}.mp3`;
}

/** Normalisasi nama SFX dari visual-direction.json -> berkas di public/assets/sfx/. */
const SFX_FILE: Record<string, string> = {
  "soft impact": "impact-soft.mp3",
  "stamp hit": "stamp-hit.mp3",
  "low pulse": "pulse-low.mp3",
  "muted low pulse": "pulse-low.mp3",
  "low thud": "thud-low.mp3",
  "low impact": "impact-low.mp3",
  "impact": "impact-soft.mp3",
  "tick": "tick.mp3",
  "gavel tap": "gavel.mp3",
  "gavel x2": "gavel.mp3",
  "gavel": "gavel.mp3",
  "camera shutter": "camera-shutter.mp3",
  "paper slide": "paper-slide.mp3",
  "whoosh": "whoosh.mp3",
};

/** Cue SFX per slug -> chapterId -> daftar nama SFX (dari visual-direction.json tiap konten). */
export const SFX_CUES: Record<string, Record<string, string[]>> = {
  "kasus-duren-tiga-sambo": {
    prolog: ["soft impact"],
    "bab-1": ["stamp hit"],
    "bab-2": ["muted low pulse"],
    "bab-3": ["camera shutter"],
    "bab-4": ["low impact"],
    "bab-5": ["low pulse"],
    vonis: ["gavel x2"],
    sesudahnya: ["soft impact"],
  },
  "angeline-bali": {
    prolog: ["soft impact"],
    "bab-1": ["paper slide", "stamp hit"],
    "bab-2": ["low pulse"],
    "bab-3": ["stamp hit", "low thud"],
    "bab-4": ["tick", "stamp hit"],
    "bab-5": ["paper slide", "gavel tap"],
    vonis: ["stamp hit", "low impact"],
    sesudahnya: ["soft impact"],
  },
  asabri: {
    prolog: ["soft impact"],
    "bab-1": ["paper slide", "stamp hit"],
    "bab-2": ["paper slide", "low thud"],
    "bab-3": ["gavel tap", "paper slide"],
    "bab-4": ["paper slide", "tick"],
    "bab-5": ["paper slide", "low impact"],
    vonis: ["stamp hit", "low impact"],
    sesudahnya: ["soft impact"],
  },
};

/** Cue SFX generik untuk konten tanpa mapping khusus di SFX_CUES.
 *  Setiap bab bernarasi mendapat ≥1 cue (nama harus ada di SFX_FILE dengan
 *  berkas nyata di public/assets/sfx) agar tak ada bab yang senyap. */
export function sfxCuesFor(slug: string, chapterId: string): string[] {
  const mapped = SFX_CUES[slug]?.[chapterId];
  if (mapped) return mapped;
  if (!VO_SLUGS.has(slug) || chapterId === "sumber") return [];
  if (chapterId === "prolog") return ["soft impact", "whoosh"];
  if (chapterId === "vonis") return ["gavel x2", "stamp hit"];
  if (chapterId === "sesudahnya") return ["soft impact"];
  const n = Number(chapterId.replace("bab-", ""));
  if (!Number.isFinite(n)) return ["tick"];
  if (n === 1) return ["tick"];
  if (n === 2) return ["paper slide", "tick"];
  if (n === 3) return ["low pulse"];
  if (n === 4) return ["paper slide", "stamp hit"];
  if (n === 5) return ["tick", "whoosh"];
  return [["paper slide"], ["tick", "whoosh"], ["low pulse"]][n % 3];
}

export function sfxFile(name: string): string | null {
  const f = SFX_FILE[name.trim().toLowerCase()];
  return f ? `assets/sfx/${f}` : null;
}

/** Frame dalam bab untuk cue SFX: stamp/gavel menyelaraskan animasi stempel/palu (~frame 20),
 *  cue lain di awal bab. Urutan kedua dst digeser +14 frame. */
export function sfxOffsetFrame(name: string, index: number): number {
  const n = name.toLowerCase();
  const base = /gavel|stamp/.test(n) ? 20 : 6;
  return base + index * 14;
}

/** Volume SFX default untuk slug di luar registry. Diturunkan 30 Des 2026:
 *  VO RMS -25 dBFS harus selalu dominan; SFX lama (20-40%) terbukti
 *  menyaingi VO dan transient tajamnya menyakitkan telinga. */
export const SFX_VOLUME = 0.1;

/** Atenuasi ekstra per jenis SFX: transient frekuensi-tinggi/puncak-keras
 *  (tick, stamp, gavel, shutter, whoosh) diturunkan lebih jauh daripada
 *  impact rendah yang memang lembut. Berkas SFX sumber juga sudah
 *  dinormalisasi -6 dB (30 Des 2026), jadi lapisan ini pengaman kedua. */
export function sfxNameGain(name: string): number {
  const n = name.toLowerCase();
  if (n.includes("tick")) return 0.35;
  if (n.includes("stamp")) return 0.55;
  if (n.includes("gavel")) return 0.6;
  if (n.includes("shutter")) return 0.65;
  if (n.includes("whoosh")) return 0.65;
  if (n.includes("paper")) return 0.8;
  return 0.9;
}

/** Volume SFX per slug dari profil jenis kontennya, dikali gain per-jenis. */
export function sfxVolumeFor(slug: string, name?: string): number {
  const v = GENERATED_SFX_VOLUME[slug];
  const base = typeof v === "number" && v > 0 ? v : SFX_VOLUME;
  return base * (name ? sfxNameGain(name) : 1);
}
