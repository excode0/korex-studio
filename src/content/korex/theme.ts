import type { CaseSeed } from "../types";
import { composeArtDirection, type ArtDirection, type ArtTheme } from "../../remotion/premium/art-direction";

/** KOREX — README: Deep Navy, Soft Flame Orange, Warm Orange, Warm Cream, Muted Coral. */
export const KOREX_THEME: ArtTheme = {
  ink: "#1F2E48", inkDeep: "#16233A", panel: "#2A3B57", ivory: "#F8E9D5",
  paper: "#F8E9D5", paperInk: "#1F2E48",
  accent: "#EA7D5B", accent2: "#F1945A", danger: "#D17D6B", muted: "#7A8CA8",
  backdrop: "halftone", heroMotifs: ["timeline", "magnifier", "waveform", "evidenceboard"],
  transition: "hard-cut", camera: "slow-push", zoomTo: 1.05, headline: "display",
};

export function getArtDirection(c: Pick<CaseSeed, "slug" | "subGenre" | "channel">): ArtDirection {
  return composeArtDirection(c, KOREX_THEME, "KOREX");
}
export type { ArtDirection };
