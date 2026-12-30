import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya (channel korex). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Garam laut bukan dari laut itu sendiri",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Butir demi butir.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Air pergi, garam tinggal.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Waktu adalah resepnya.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Tanpa muara ke laut.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Laut asin karena sungai setia.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Siklus berlanjut hari ini.",
    subject: "Kenapa Laut Asin — Sungai Membawa Garam Abad Ini Pada Abad Berikutnya",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
