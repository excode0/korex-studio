import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur (channel excode). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Aplikasi diam menguras bateraimu",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Ponsel tetap bekerja.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Tak boleh tidur.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Tetesan jadi banjir.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Latar dijinakkan.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Semalaman diam, pagi hari kritis.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Ponselmu bekerja saat kau tidur.",
    subject: "Baterai Boros Aplikasi Latar — Ponsel yang Tak Pernah Benar-Benar Tidur",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
