import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIANG HARI", "DIURNAL"],
    "bab-2": ["PUTIH SALJU", "MENYAMAR SEMPURNA"],
    "bab-3": ["TELINGA ASIMETRIS", "DI BAWAH SALJU"],
    "bab-4": ["POPULASI LEMING", "DENYUT TUNDRA"],
    "vonis": ["DIURNAL"],
    "sesudahnya": ["SALJU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
