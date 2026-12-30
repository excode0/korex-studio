import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008 (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "4 anak perempuan dibunuh",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Tokyo dan Saitama.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Ayah korban melihatnya.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Empat dakwaan terbukti.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Gantung Jepang.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Empat vonis, satu hukuman gantung.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Tokyo-Saitama tak melupakan empat nama itu.",
    subject: "Tsutomu Miyazaki — Pembunuh Otaku Jepang Dieksekusi 2008",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
