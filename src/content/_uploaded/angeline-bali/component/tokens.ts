import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadDMSerif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";

const manrope = loadManrope("normal", { weights: ["700", "800"] });
const inter = loadInter("normal", { weights: ["400", "600"] });
const dmSerif = loadDMSerif("normal", { weights: ["400"] });
const dmSerifItalic = loadDMSerif("italic", { weights: ["400"] });
const plex = loadPlexMono("normal", { weights: ["500", "700"] });

export const FONT = {
  display: `"${manrope.fontFamily}", Manrope, "Arial Narrow", sans-serif`,
  body: `"${inter.fontFamily}", Inter, sans-serif`,
  serif: `"${dmSerif.fontFamily}", "DM Serif Display", Georgia, serif`,
  serifItalic: `"${dmSerifItalic.fontFamily}", "DM Serif Display", Georgia, serif`,
  mono: `"${plex.fontFamily}", "IBM Plex Mono", monospace`,
} as const;

export const COLOR = {
  ink: "#0A0D12",
  inkDeep: "#06080C",
  panel: "#121821",
  panel2: "#1A222D",
  ivory: "#F4F0E8",
  paper: "#E8E1D2",
  paperInk: "#1A1712",
  crimson: "#D83B4B",
  coral: "#E06453",
  teal: "#48B9A7",
  gold: "#D9B44A",
  sage: "#9EB2A4",
  slate: "#8993A3",
  line: "rgba(244,240,232,0.18)",
  lineSoft: "rgba(244,240,232,0.09)",
  black: "#05070A",
} as const;

export const SAFE = {
  left: 60,
  right: 60,
  top: 52,
  bottom: 96,
  width: 960,
} as const;
