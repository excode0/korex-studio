import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["HAPUS LOKAL", "SESI BERSIH"],
    "bab-2": ["ISP MELIHAT", "IP TERCATAT"],
    "bab-3": ["SITUS MELIHAT", "IP TERCATAT"],
    "bab-4": ["VPN TERPISAH", "ALAT BERBEDA"],
    "vonis": ["INCOGNITO"],
    "sesudahnya": ["SAMARAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
