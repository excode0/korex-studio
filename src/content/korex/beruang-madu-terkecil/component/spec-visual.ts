import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara (channel korex). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "60 kilogram beruang terkecil",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Jauh dari kutub raksasa.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Seperti sidik jari visual.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Rayap dan buah hutan.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Sekecil raksasa tidur tinggi.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Terkecil di antara beruang raksasa dunia.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Ladam oranye di dada pemanjat madu kecil.",
    subject: "Beruang Madu — Terkecil yang Memanjat Madu Hutan Asia Tenggara",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
