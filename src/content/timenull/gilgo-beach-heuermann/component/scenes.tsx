import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2010", "PENEMUAN PERTAMA"],
    "bab-2": ["4 KORBAN", "SATU POLA"],
    "bab-3": ["2023", "DIDAKWA"],
    "bab-4": ["BELUM DIADILI", "PRASEDANG"],
    "vonis": ["10 JASAD", "2023 DAKWA"],
    "sesudahnya": ["PANTAU SIDANG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
