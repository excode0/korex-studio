import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2–3", "gas air mata"],
    "bab-2": ["135", "terburuk"],
    "bab-3": ["kelalaian", "FIFA melarang"],
    "bab-4": ["terdakwa", "tuntutan"],
    "bab-5": ["1 tahun 6 bulan", "bebas"],
    "bab-6": ["135 nama", "peringatan"],
    "vonis": ["Panpel dihukum. Polisi bebas."],
    "sesudahnya": ["Yang tidak pulang."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
