import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL — O.J. Simpson — Abad Ini Tidak Akan Melupakan Sidangnya (direction premium generik).
 * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder
 * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Menegakkan pertanyaan pembuka cerita.",
    subject: "O.J. Simpson — Abad Ini Tidak Akan Melupakan Sidangnya",
    action: "Panggung malam perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["slow-push"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Dua nyawa berakhir.",
    subject: "Nicole Brown Simpson",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Amerika berhenti menonton.",
    subject: "O.J. Simpson",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "The Trial of the Century dimulai.",
    subject: "Sarung tangan hitam",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Not guilty.",
    subject: "O.J. Simpson",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Bertanggung jawab.",
    subject: "Putusan perdata 1997",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-6": base({
    objective: "Penjara & akhir hidup.",
    subject: "O.J. Simpson",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "close-up", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
    subject: "Pidana: bebas. Perdata: bertanggung jawab.",
    action: "Tipografi vonis besar dengan stempel PUTUSAN",
    emotion: "Formal dan final",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["verdict-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Sidang yang mengubah TV.",
    subject: "Ronald Goldman",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};
