import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Rp15,7 miliar",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Harga sebuah putusan.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Peta aliran suap dibuka.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "12,5 tahun dan Rp14,7 miliar.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Korupsi di lembaga peradilan.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Vonis untuk pengatur vonis.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Upaya hukum menentukan finalitas.",
    subject: "Arif Nuryanta — Hakim yang Didakwa Suap Rp15,7 Miliar",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
