import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "6 tahun untuk kekasihnya",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Peristiwa menggemparkan.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Seluruh Jepang menonton.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Kerja paksa enam tahun.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Hidup setelah penjara.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "6 tahun untuk kasus paling terkenal Jepang.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Budaya Jepang mengingat Sada Abe.",
    subject: "Sada Abe — Pembunuh Kekasih Tokyo 1936 yang Melepas Tekanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
