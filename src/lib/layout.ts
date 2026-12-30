import type { ArtKind } from "../content/types";
import type { CompositionFamily } from "./director";

/**
 * COMPOSITION ENGINE (korex brief §9)
 * Satu keluarga komposisi = satu keputusan tata letak yang nyata di frame:
 * di mana seni berada, di mana headline berada, dan chrome apa yang membingkainya.
 * Renderer (remotion/scenes.tsx) HANYA membaca tabel ini — tidak ada tata letak
 * ad-hoc per scene di renderer.
 */
export type HeadVariant = "top" | "lower" | "rail" | "centered";
export type ArtChrome = "none" | "frame" | "blueprint" | "paper" | "plate" | "screen";

export interface FrameLayout {
  /** Area gambar pada kanvas 1080×1920 + crop viewBox SVG (selalu 1080-unit space). */
  art: { x: number; y: number; w: number; h: number; crop: string; fit?: "slice" | "meet" };
  head: HeadVariant;
  chrome: ArtChrome;
  /** Latar kanvas di belakang stage. */
  backdrop: "ink" | "blueprint";
  /** Label media di atas stage (identifikasi jujur: ilustrasi vs foto). */
  mediaTag: string;
  /** Keterangan plate untuk keluarga arsip. */
  plate: boolean;
}

/** Stage standar 1080×1920 — v3 (Sambo-first): stage BESAR & penuh, tanpa letterbox.
 *  Rasio crop disamakan persis dengan rasio stage (`slice` tanpa potongan berarti):
 *  seluruh lebar kanvas terlihat, aksi art dirancang di band y ≈ 560–1800 dengan
 *  kaki figur di y ≈ 1650–1760 — tidak ada lagi langit hitam kosong di dalam bingkai. */
export const LAYOUTS: Record<CompositionFamily, FrameLayout> = {
  "cinematic-wide": {
    art: { x: 40, y: 500, w: 1000, h: 1120, crop: "0 560 1080 1209" },
    head: "top", chrome: "frame", backdrop: "ink",
    mediaTag: "ILUSTRASI REKONSTRUKSI", plate: false,
  },
  "fullbleed-doc": {
    art: { x: 0, y: 0, w: 1080, h: 1920, crop: "0 0 1080 1920" },
    head: "lower", chrome: "none", backdrop: "ink",
    mediaTag: "ILUSTRASI SUASANA", plate: false,
  },
  "split-evidence": {
    art: { x: 400, y: 500, w: 640, h: 1120, crop: "0 30 1080 1890" },
    head: "rail", chrome: "frame", backdrop: "ink",
    mediaTag: "VISUALISASI BUKTI", plate: false,
  },
  "typography": {
    art: { x: 40, y: 560, w: 1000, h: 1060, crop: "0 680 1080 1145" },
    head: "centered", chrome: "plate", backdrop: "ink",
    mediaTag: "DOKUMEN VISUAL", plate: true,
  },
  "technical-visualization": {
    art: { x: 50, y: 500, w: 980, h: 1120, crop: "0 540 1080 1234" },
    head: "top", chrome: "blueprint", backdrop: "blueprint",
    mediaTag: "VISUALISASI TEKNIS", plate: false,
  },
  "mixed-media": {
    art: { x: 86, y: 540, w: 908, h: 1080, crop: "0 520 1080 1279" },
    head: "top", chrome: "paper", backdrop: "ink",
    mediaTag: "KOMPOSISI CAMPURAN", plate: false,
  },
  "close-up": {
    art: { x: 0, y: 500, w: 1080, h: 1120, crop: "0 700 1080 1080" },
    head: "top", chrome: "none", backdrop: "ink",
    mediaTag: "DETAIL NARATIF", plate: false,
  },
  "archival-sequence": {
    art: { x: 74, y: 540, w: 932, h: 1080, crop: "0 620 1080 1248" },
    head: "top", chrome: "plate", backdrop: "ink",
    mediaTag: "PLATE ARSIP", plate: true,
  },
  "screen-demo": {
    art: { x: 60, y: 540, w: 960, h: 1080, crop: "0 580 1080 1215" },
    head: "top", chrome: "screen", backdrop: "ink",
    mediaTag: "TAMPILAN LAYAR", plate: false,
  },
};

/** Pemetaan jujur dari jenis art generik ke keluarga komposisi (genericSpec). */
export const ART_COMPOSITION: Record<ArtKind, CompositionFamily> = {
  "house-night": "fullbleed-doc",
  street: "cinematic-wide",
  court: "split-evidence",
  prison: "close-up",
  evidence: "split-evidence",
  map: "technical-visualization",
  press: "split-evidence",
  "victim-tribute": "fullbleed-doc",
  archive: "archival-sequence",
  city: "cinematic-wide",
};
