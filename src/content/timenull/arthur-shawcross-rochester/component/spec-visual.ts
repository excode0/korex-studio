import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "14 korban seumur hidupnya",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Pembunuhan pertama.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Deretan korban baru.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "250 tahun hingga seumur hidup.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Di penjara.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Bebas 1987, membunuh lagi.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Pelajaran pembebasan bersyarat.",
    subject: "Arthur Shawcross — Pembunuh Sungai Genesee yang Dibebaskan Terlalu Cepat",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
