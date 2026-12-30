/**
 * korex Visual Design System v2 — Crimson Digital.
 *
 * Palet produksi:
 *   Crimson #D83B4B · Deep Ink #10131B · Editorial Ivory #F4F0E8
 *   Digital Teal #48B9A7 · Evidence Gold #D9B44A · Slate #8993A3 · Surface #292F3B
 * Rekonsiliasi dengan token lama KOREX:
 *   - evidence lama #B3402E (merah bata)  -> crimson produksi (penekanan naratif)
 *   - brass lama #C9A227                  -> Evidence Gold (timestamp & bukti)
 *   - paper lama #E9E2D0                  -> Editorial Ivory
 *   - fog lama #9AA7B4                    -> Slate
 *   - panel2 lama #1B232E                 -> Surface #292F3B
 * Kode warna per-tokoh di data JSON (mis. Putri #C9758A) adalah identitas orang dan TIDAK diubah.
 *
 * Tipografi produksi: Manrope ExtraBold (headline), Inter (body), DM Serif Display
 * (penekanan editorial), IBM Plex Mono (timestamp/data). Dimuat lewat
 * @remotion/google-fonts di scenes.tsx agar jalur render CLI & Player sama-sama mendapat font.
 */
export const TOKENS = {
  color: {
    crimson: "#D83B4B",
    ink: "#10131B",
    ivory: "#F4F0E8",
    teal: "#48B9A7",
    gold: "#D9B44A",
    slate: "#8993A3",
    surface: "#292F3B",
    // turunan terukur dari palet produksi
    inkDeep: "#080B0F",
    inkStage: "#0C1219",
    panel: "#171E29",
    panel2: "#292F3B", // = surface
    line: "#3D4656",
    lineSoft: "#33404F",
    slateDeep: "#1E2838",
    slateMid: "#26313F",
    lineDark: "#33404F",
    black: "#05070A",
    ice: "#B7C7D9",
    glass: "#9FC8DE",
    flash: "#FFE9A8",
    flame: "#F2B544",
    crimsonDeep: "#571F2B",
    crimsonInk: "#401823",
    amber: "#D9B44A", // = gold
    white: "#FFFFFF",
    // alias lama (kompatibilitas impor)
    evidence: "#D83B4B",
    brass: "#D9B44A",
    paper: "#F4F0E8",
    fog: "#8993A3",
  },
  stroke: { hair: 2, standard: 3, strong: 5, bold: 8 },
  radius: { sharp: 0, sm: 10, md: 20 },
  text: {
    display: "Manrope",
    body: "Inter",
    editorial: "DM Serif Display",
    mono: "IBM Plex Mono",
  },
  /** Zona aman kanvas 1080×1920. */
  zones: {
    hud: { top: 24, bottom: 170 },
    headline: { top: 210, bottom: 560 },
    stage: { top: 566, bottom: 1500 },
    caption: { top: 1610, bottom: 1860 },
  },
  motion: {
    camera: { still: 1, pushEmotional: 1.035, pan: 18 },
    dipFrames: 12,
    fadeFrames: 22,
  },
  type: {
    headline: { max: 100, mid: 88, min: 78, lineHeight: 1.02, weight: 800 },
    caption: { max: 64, mid: 56, min: 48, lineHeight: 1.12, weight: 800 },
    railHeadline: { max: 52, min: 44, lineHeight: 1.06, weight: 800 },
  },
  stage: { inset: 40, border: 2, tick: 18 },
} as const;

export type TokenColor = keyof typeof TOKENS.color;
