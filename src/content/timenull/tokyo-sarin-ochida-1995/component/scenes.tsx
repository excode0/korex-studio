import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Tokyo Metro", "sarin"],
    "bab-2": ["13 tewas", "penggerebekan"],
    "bab-3": ["Asahara", "ditangkap"],
    "bab-4": ["6 Juli 2018", "tujuh orang"],
    "bab-5": ["peringatan", "20 Maret"],
    "vonis": ["Asahara & senior Aum dieksekusi (2018)."],
    "sesudahnya": ["23 tahun menutup bab Aum."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
