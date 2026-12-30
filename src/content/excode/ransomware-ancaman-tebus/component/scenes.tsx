import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PHISHING", "GERAK LATERAL"],
    "bab-2": ["ENKRIPSI", "KUNCI PENYERANG"],
    "bab-3": ["TAK ADA JAMINAN", "DANA SERANGAN BARU"],
    "bab-4": ["BACKUP OFFLINE", "MFA", "PATCH"],
    "vonis": ["ENKRIPSI", "BACKUP"],
    "sesudahnya": ["SERIUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
