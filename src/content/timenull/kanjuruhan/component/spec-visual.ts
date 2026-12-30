import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL — Kanjuruhan — 135 Nyawa di Pintu yang Terkunci (direction premium generik).
 * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder
 * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Menegakkan pertanyaan pembuka cerita.",
    subject: "Kanjuruhan — 135 Nyawa di Pintu yang Terkunci",
    action: "Panggung malam perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["slow-push"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Arema kalah di kandang.",
    subject: "Larangan FIFA soal gas air mata",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "135 tidak pulang.",
    subject: "press",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "motion-graphic", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Semua lalai.",
    subject: "Larangan FIFA soal gas air mata",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Panpel dihukum.",
    subject: "Abdul Haris",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "1,5 tahun & bebas.",
    subject: "Abdul Haris",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-6": base({
    objective: "Kanjuruhan menunggu.",
    subject: "Stadion Kanjuruhan, Malang",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
    subject: "Panpel dihukum. Polisi bebas.",
    action: "Tipografi vonis besar dengan stempel PUTUSAN",
    emotion: "Formal dan final",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["verdict-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Yang tidak pulang.",
    subject: "Stadion Kanjuruhan, Malang",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};
