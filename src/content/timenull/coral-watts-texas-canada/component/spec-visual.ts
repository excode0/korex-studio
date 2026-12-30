import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Coral Watts — Pembunuh 12 Korban vonis Kanada (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "12 korban dua negara",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Kanada lalu Texas.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Suami korban bertindak.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Seumur hidup berturut.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Kanada menutup berkas hidupnya.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "3 vonis Kanada, 12 atribusi dua negara.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Dua negara mengingat perempuan-perempuannya.",
    subject: "Coral Watts — Pembunuh 12 Korban vonis Kanada",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
