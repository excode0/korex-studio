import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["10 DES 2026", "150 NEGARA"],
    "bab-2": ["PROAKTIF", "RINGKASAN PAGI"],
    "bab-3": ["1/3 LEBIH JARANG", "IZIN BERTINGKAT"],
    "bab-4": ["CLOUD VM", "OPUS 5.5"],
    "vonis": ["150 NEGARA", "PROAKTIF"],
    "sesudahnya": ["IZIN PERMANEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
