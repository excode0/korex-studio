import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL — Jack the Ripper — Whitechapel 1888 & Misteri Abadi (direction premium generik).
 * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder
 * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Menegakkan pertanyaan pembuka cerita.",
    subject: "Jack the Ripper — Whitechapel 1888 & Misteri Abadi",
    action: "Panggung malam perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["slow-push"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Whitechapel berdarah.",
    subject: "Whitechapel, London Timur",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Dua dalam satu malam.",
    subject: "evidence",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "motion-graphic", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Korban terakhir kanonis.",
    subject: "Daftar kanonis polisi",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Ratusan nama, nol vonis.",
    subject: "Aaron Kosminski",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Misteri abadi Whitechapel.",
    subject: "Whitechapel, London Timur",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
    subject: "Tidak ada vonis dalam 137 tahun.",
    action: "Tipografi vonis besar dengan stempel PUTUSAN",
    emotion: "Formal dan final",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["verdict-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Namanya tetap perempuan-perempuan itu.",
    subject: "Whitechapel, London Timur",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};
