import type { CaseSeed } from "../types";
import { composeArtDirection, type ArtDirection, type ArtTheme } from "../../remotion/premium/art-direction";

/** TIME NULL — README: dark, misterius, sinematik, hitam dan ungu. */
export const TIMENULL_THEME: ArtTheme = {
  ink: "#0B0A12", inkDeep: "#07060C", panel: "#16131F", ivory: "#F2EFE9",
  paper: "#E8E3F2", paperInk: "#191620",
  accent: "#9B7BF0", accent2: "#C9B8FF", danger: "#C4B5FD", muted: "#9A93AC",
  backdrop: "grid", heroMotifs: ["evidenceboard", "docstack", "route", "magnifier"],
  transition: "dip-to-black", camera: "slow-push", zoomTo: 1.06, headline: "serif",
};

export function getArtDirection(c: Pick<CaseSeed, "slug" | "subGenre" | "channel">): ArtDirection {
  return composeArtDirection(c, TIMENULL_THEME, "Time Null Noir");
}

/** Stempel penutup berkas Time Null — jujur pada status kasus. */
export function verdictStamp(c: Pick<CaseSeed, "status">): string {
  if (c.status === "belum-terpecahkan") return "BELUM TERUNGKAP";
  if (c.status === "berjalan") return "MASIH BERPROSES";
  return "PUTUSAN";
}
export type { ArtDirection };
