import type { CaseSeed } from "../content/types";
import type { Chapter } from "./story";
import { ART_COMPOSITION } from "./layout";
import { PREMIUM_SPECS } from "../content/premium-specs";

const BESPOKE_SPECS: Record<string, Record<string, SceneSpec>> = PREMIUM_SPECS;

/**
 * AI VISUAL DIRECTOR (brief Â§6 v2) â€” spesifikasi visual EKSPLISIT per scene,
 * ditulis SEBELUM adegan digambar. Renderer (scenes.tsx) membaca spec ini untuk
 * memilih keluarga komposisi & perilaku kamera; manifest mencatatnya per bab.
 * Aturan keras: tidak ada JSX/SVG yang digambar langsung dari narasi mentah
 * tanpa spec â€” setiap keputusan punya alasan naratif yang tertulis di sini.
 *
 * Fase pola: Sambo ditulis tangan penuh (15 scene). Kasus lain memakai
 * `genericSpec` berbasis aturan sampai spec bespoke-nya ditulis â€” status itu
 * terlihat di manifest (`bespoke: false`), tidak disembunyikan.
 */
export type CompositionFamily =
  | "fullbleed-doc"            // A. art memenuhi layar, headline lower-third
  | "split-evidence"           // B/C. rel investigasi kiri + panggung bukti kanan
  | "typography"               // E. tipografi editorial sebagai fokus atas
  | "cinematic-wide"           // A. panggung berbingkai, headline atas (default kronologi)
  | "technical-visualization"  // D. diagram teknis + grid + bracket teal
  | "mixed-media"              // F. kolase: gambar di atas mat kertas
  | "close-up"                 // G. crop dekat penuh lebar
  | "archival-sequence"        // H. plate arsip berbingkai kertas
  | "screen-demo";             // I. layar/bezel dengan bilah jendela

const base = (s: SceneSpec): SceneSpec => s;

export type CameraBehavior = "static" | "slow-push" | "pan";
export type TransitionBehavior =
  | "hard-cut" | "dip-to-black" | "fade-from-black" | "fade-to-black"
  | "flash-cut"      // kilat putih singkat (tembakan/sinyal)
  | "push-through"   // hitam + garis emas membuka dari tengah (melewati momen)
  | "wipe";          // bilah crimson menyapu layar

export interface SceneSpec {
  /** Tujuan scene dalam satu kalimat naratif. */
  objective: string;
  subject: string;
  action: string;
  emotion: string;
  medium: "custom-illustration-bespoke" | "motion-graphic" | "real-photography-moments" | "typography";
  composition: CompositionFamily;
  camera: CameraBehavior;
  /** Event visual bernama, terikat narasi (dirender sebagai aksi di art). */
  motionEvents: string[];
  transitionIn: TransitionBehavior;
  transitionOut: TransitionBehavior;
}

export function isBespokeChapter(c: CaseSeed, ch: Chapter): boolean {
  return ch.id in (BESPOKE_SPECS[c.slug] ?? {});
}

/** Aturan generik untuk kasus lain â€” jujur berlabel generik sampai spec bespoke ditulis. */
export function genericSpec(c: CaseSeed, ch: Chapter): SceneSpec {
  if (ch.kind === "sources") {
    return base({
      objective: "Menutup video dengan sumber yang bisa diverifikasi pembaca.",
      subject: "Daftar sumber bacaan", action: "Daftar sumber muncul berurutan di atas arsip",
      emotion: "Transparan dan dapat diperiksa", medium: "typography", composition: "typography", camera: "static",
      motionEvents: ["source-list-stagger"], transitionIn: "dip-to-black", transitionOut: "fade-to-black",
    });
  }
  if (ch.kind === "verdict") {
    return base({
      objective: "Menyampaikan putusan pengadilan sesuai atribusi putusannya.",
      subject: ch.headline, action: "Tipografi vonis besar dengan stempel PUTUSAN",
      emotion: "Formal dan final", medium: "typography", composition: "typography", camera: "static",
      motionEvents: ["verdict-stamp"], transitionIn: "dip-to-black", transitionOut: "dip-to-black",
    });
  }
  if (ch.kind === "hook") {
    return base({
      objective: "Menegakkan pertanyaan pembuka cerita.",
      subject: c.title, action: "Panggung malam perlahan mendekat (slow push)",
      emotion: "Misteri", medium: "motion-graphic", composition: "fullbleed-doc", camera: "slow-push",
      motionEvents: ["slow-push"], transitionIn: "fade-from-black", transitionOut: "dip-to-black",
    });
  }
  // Komposisi dipilih dari JENIS VISUAL bab (art), bukan satu template untuk semua.
  const composition = ART_COMPOSITION[ch.art] ?? "cinematic-wide";
  const emotional = composition === "fullbleed-doc" || composition === "close-up";
  return base({
    objective: ch.headline,
    subject: ch.cues[0]?.asset.label ?? ch.art,
    action: "Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut",
    emotion: "Investigatif",
    medium: ch.cues.length ? "real-photography-moments" : "motion-graphic",
    composition,
    camera: emotional ? "slow-push" : "static",
    motionEvents: ["scene-progress", ...(ch.cues.length ? ["photo-moments"] : [])],
    transitionIn: "dip-to-black",
    transitionOut: ch.kind === "aftermath" ? "fade-to-black" : "dip-to-black",
  });
}

export function getSceneSpec(c: CaseSeed, ch: Chapter): SceneSpec & { bespoke: boolean } {
  const spec = BESPOKE_SPECS[c.slug]?.[ch.id];
  if (spec) return { ...spec, bespoke: true };
  return { ...genericSpec(c, ch), bespoke: false };
}
