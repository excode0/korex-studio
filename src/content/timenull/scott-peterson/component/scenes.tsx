import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Natal", "Modesto"],
    "bab-2": ["Teluk", "April 2003"],
    "bab-3": ["Amber Frey", "vonis mati"],
    "bab-4": ["2020", "seumur hidup"],
    "vonis": ["Bersalah tetap. Mati menjadi seumur hidup."],
    "sesudahnya": ["Conner & Laci."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
