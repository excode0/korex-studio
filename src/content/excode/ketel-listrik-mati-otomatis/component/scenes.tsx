import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["100 DERAJAT", "DIDIHAN PERTAMA"],
    "bab-2": ["UAP KE CERAT", "BIMETAL PANAS"],
    "bab-3": ["KLIK BUNYI", "DAYA TERPUTUS"],
    "bab-4": ["SIAP LAGI", "SIKLUS BIMETAL"],
    "vonis": ["BIMETAL KETEL"],
    "sesudahnya": ["100 DERAJAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
