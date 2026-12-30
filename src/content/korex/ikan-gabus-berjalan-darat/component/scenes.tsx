import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIRIP KAKI", "MERAYAP DARAT"],
    "bab-2": ["ORGAN NAPAS", "ATMOSFER LANGSUNG"],
    "bab-3": ["KOLAM KERING", "BERTAHAN LUMPUR"],
    "bab-4": ["MIGRASI DARAT", "MUSIM HUJAN"],
    "vonis": ["SNAKEHEAD"],
    "sesudahnya": ["BERJALAN DARAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
