import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JADI TANGGA", "PERMUKAAN ATAS"],
    "bab-2": ["RANTAI BESAR", "PUTAR TANPA PUTUS"],
    "bab-3": ["REL LENGKUNG", "CETAKAN TAK TERLIHAT"],
    "bab-4": ["BERDIRI DIAM", "DIBAWA NAIK"],
    "vonis": ["DINAMIS"],
    "sesudahnya": ["ESKALATOR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
