import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KLIK SONAR", "TAK TERDENGAR"],
    "bab-2": ["MELON FOKUS", "BERKAS TERARAH"],
    "bab-3": ["TERIMA GEMA", "RAHANG LEMAK"],
    "bab-4": ["PETA AKUSTIK", "LEBIH BAIK MATA"],
    "vonis": ["ECHOLOCATION"],
    "sesudahnya": ["SONAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
