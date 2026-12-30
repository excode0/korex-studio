import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing (channel korex). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Kepala burung hantu berputar 270 derajat",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Kepala harus menoleh.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Lebih dari mamalia.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Reservoir di tengkorak.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Anti ledakan pembuluh.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "270 derajat tanpa putus darah.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Mata diam, kepala bekerja.",
    subject: "Burung Hantu Leher Putar — Kepala 270 Derajat Tanpa Pusing",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
