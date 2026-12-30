import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERPISAH AMAN", "BELUM BERCAMPUR"],
    "bab-2": ["LEDAK KIMIA", "HANGAT MENDIDIH"],
    "bab-3": ["SEMPROT PANAS", "PREDATOR MUNDUR"],
    "bab-4": ["ULANGAN LEDAK", "CADANGAN KIMIA"],
    "vonis": ["BOMBARDIER"],
    "sesudahnya": ["MERIAM KIMIA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
