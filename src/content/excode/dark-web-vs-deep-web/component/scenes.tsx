import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["EMAIL BANK", "PRIVAT BERLOGIN"],
    "bab-2": [".ONION", "IRISAN KECIL"],
    "bab-3": ["TOR AMAN", "PASAR GELAP"],
    "bab-4": ["GELAP BIASA", "PRIVASI SAH"],
    "vonis": ["DEEP VS DARK"],
    "sesudahnya": ["LAPISAN WEB"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
