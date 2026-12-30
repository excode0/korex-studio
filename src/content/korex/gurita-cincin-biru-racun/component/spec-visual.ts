import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida (channel korex). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Seribu kali lebih mematikan dari sianida",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Cincin biru elektrik.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Gigitan nyaris tak terasa.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Jangan sentuh aku.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Menit-menit kritis korban.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Golf kecil, racun ribuan kali sianida.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Cincin elektrik pemegang racun terumbu.",
    subject: "Gurita Cincin Biru — Kecilnya Mematikan Seribu Kali Sianida",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
