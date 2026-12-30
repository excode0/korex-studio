import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL — Bom Marriott & Ritz — Sarapan yang Tak Selesai (direction premium generik).
 * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder
 * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Menegakkan pertanyaan pembuka cerita.",
    subject: "Bom Marriott & Ritz — Sarapan yang Tak Selesai",
    action: "Panggung malam perlahan mendekat (slow push)",
    emotion: "Misteri",
    medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["slow-push"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Dua hotel, dua ledakan.",
    subject: "Nana Suryana / jaringan hotel",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Jaringan itu mengaku pola.",
    subject: "Nana Suryana / jaringan hotel",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Dalang tewas.",
    subject: "Noordin M Top",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Kurirnya diadili.",
    subject: "Nana Suryana / jaringan hotel",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "split-evidence", camera: "static",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Mega Kuningan bangkit.",
    subject: "Nana Suryana / jaringan hotel",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
    subject: "Jaringan divonis. Dalang tewas.",
    action: "Tipografi vonis besar dengan stempel PUTUSAN",
    emotion: "Formal dan final",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["verdict-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "Tujuh menit yang mengubah keamanan hotel.",
    subject: "Nana Suryana / jaringan hotel",
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["scene-progress", "photo-moments"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};
