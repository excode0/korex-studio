import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "17 terdakwa",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Pembinaan yang berakhir kematian.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Dari perwira sampai tamtama.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "9 tahun dan 6 tahun, plus pecat.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "14 hari menentukan langkah.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "17 vonis, satu putusan institusi.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Menunggu tenggang 14 hari.",
    subject: "Prada Lucky Namo — 17 Terdakwa, Satu Kematian di Barak",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
