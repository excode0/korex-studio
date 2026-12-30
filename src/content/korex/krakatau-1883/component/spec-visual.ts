import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Krakatau 1883 — Ledakan yang Didengar Satu Planet (channel korex). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Pada 27 Agustus 1883, sebuah gunung di Selat Sunda meledak begitu kera",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Sebuah pulau, lalu hilang separuh.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Tsunami datang setelah letusan.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Duka dan kewaspadaan",
    medium: "motion-graphic", composition: "archival-sequence", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Didengar di Perth sampai Rodrigues.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Dunia mendingin beberapa tahun.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Anak Krakatau muncul.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Babak baru dari kaldera lama.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Segelintir pulau yang tersisa dijaga.",
    subject: "Krakatau 1883 — Ledakan yang Didengar Satu Planet",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
