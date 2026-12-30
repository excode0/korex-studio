import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — Peter Sutcliffe — Yorkshire Ripper 1975–81 (channel timenull). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "13 korban dalam lima tahun",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Wilma McCann tewas.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Peluang yang hilang.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Pelat nomor palsu.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Wafat 2020.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "13 vonis, 20 hukuman seumur hidup.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Reformasi penyidikan Inggris.",
    subject: "Peter Sutcliffe — Yorkshire Ripper 1975–81",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
