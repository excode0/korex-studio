import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025 (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Vonis dibuka lagi",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Orang tua ditemukan tewas.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Vonis seumur hidup.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Usia dan rehabilitasi.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "50 sampai seumur hidup.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "35 tahun menuju vonis ulang.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Bab pembebasan kini terbuka.",
    subject: "Menendez Bersaudara — Vonis Seumur Hidup yang Dibuka Lagi 2025",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
