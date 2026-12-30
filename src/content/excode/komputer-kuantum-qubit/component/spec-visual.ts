import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus (channel excode). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Qubit bukan nol atau satu, melainkan campuran keduanya sekaligus — sup",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Campuran keduanya sekaligus.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Korelasi lebih dari sekadar kebetulan.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Kuatkan yang benar.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Kemungkinan menjadi kepastian.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Kemungkinan yang dikendalikan, bukan dicoba semua.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Skala masih rapuh.",
    subject: "Komputer Kuantum — Qubit yang Berada di Mana-mana Sekaligus",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
