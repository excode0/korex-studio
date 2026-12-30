import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL — D.B. Cooper — Pria dengan Parasut yang Tak Pernah Kembali (direction premium generik).
 * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder
 * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Menegakkan pertanyaan pembuka cerita.",
    subject: "D.B. Cooper — Pria dengan Parasut yang Tak Pernah Kembali",
    action: "Panggung malam perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["slow-push"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Cooper naik di Portland.",
    subject: "‘D.B. Cooper’",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "36 penumpang dibebaskan.",
    subject: "Catatan tebusan di Seattle",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Seribu tersangka.",
    subject: "‘D.B. Cooper’",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Lembaran US$20 ditemukan.",
    subject: "Uang di tepi Columbia (1980)",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "FBI menyerah secara aktif.",
    subject: "‘D.B. Cooper’",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
    subject: "Tidak ada vonis. Tidak ada nama.",
    action: "Tipografi vonis besar dengan stempel PUTUSAN",
    emotion: "Formal dan final",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["verdict-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Pintu pesawat berubah selamanya.",
    subject: "‘D.B. Cooper’",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};
