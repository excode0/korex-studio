import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka (channel excode). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Ada jenis brankas yang siapa pun bisa menguncinya, tapi hanya pemilikn",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Hanya pemilik membuka.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Berbagi tanpa berbagi rahasia.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Kunci privat juga bisa menandatangani.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Di balik gembokmu.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Berbagi kunci tanpa membocorkan rahasia.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Kuantum mengancam, kriptografi pasca-kuantum lahir.",
    subject: "Kunci Publik — Kotak Surat yang Hanya Pemiliknya Bisa Buka",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
