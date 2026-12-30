import type { CaseSeed } from "../types";
import { composeArtDirection, type ArtDirection, type ArtTheme } from "../../remotion/premium/art-direction";

/** EXCODE — README: Crimson, Near Black, Charcoal, Off White, Electric Blue. */
export const EXCODE_THEME: ArtTheme = {
  ink: "#09090B", inkDeep: "#050506", panel: "#18181B", ivory: "#F5F5F5",
  paper: "#E9E9EC", paperInk: "#0E0E10",
  accent: "#E51B2B", accent2: "#278BFF", danger: "#E51B2B", muted: "#8B8B95",
  backdrop: "scanlines", heroMotifs: ["network", "waveform", "timeline", "magnifier"],
  transition: "hard-cut", camera: "slow-push", zoomTo: 1.04, headline: "display",
};

export function getArtDirection(c: Pick<CaseSeed, "slug" | "subGenre" | "channel">): ArtDirection {
  return composeArtDirection(c, EXCODE_THEME, "EXCODE Tech");
}
export type { ArtDirection };
