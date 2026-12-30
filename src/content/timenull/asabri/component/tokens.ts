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
  ink: "#0B0A12",
  inkDeep: "#06080C",
  panel: "#16131F",
  panel2: "#1A222D",
  ivory: "#F2EFE9",
  paper: "#E8E3F2",
  paperInk: "#1A1712",
  crimson: "#9B7BF0",
  coral: "#E06453",
  teal: "#48B9A7",
  gold: "#9B7BF0",
  sage: "#9EB2A4",
  slate: "#9A93AC",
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
