import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca (channel excode). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Hanya pengirim dan penerima bisa membaca",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Pengantar buta.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Tanpa pernah bertemu fisik.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Bocor satu, lain aman.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "E2EE bukan jimat.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Dua ujung memegang kunci.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Privasi adalah arsitektur, bukan janji.",
    subject: "Enkripsi Ujung-ke-Ujung Pesan — Hanya Dua Ujung yang Bisa Membaca",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
