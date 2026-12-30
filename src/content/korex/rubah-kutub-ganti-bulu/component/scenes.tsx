import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PUTIH SALJU", "MENYATU BEKU"],
    "bab-2": ["COKELAT BINTIK", "TUNDRA GELAP"],
    "bab-3": ["PICU CAHAYA", "HORMON MUSIM"],
    "bab-4": ["DUA KALI SETAHUN", "SEUMUR HIDUP"],
    "vonis": ["GANTI BULU"],
    "sesudahnya": ["MUSIMAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
