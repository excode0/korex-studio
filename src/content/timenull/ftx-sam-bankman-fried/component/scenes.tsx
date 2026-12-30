import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["CoinDesk", "FTT"],
    "bab-2": ["bankrut", "Ray III"],
    "bab-3": ["ditangkap", "ekstradisi"],
    "bab-4": ["tujuh dakwaan", "Ellison"],
    "bab-5": ["25 tahun", "2024"],
    "vonis": ["SBF: 25 tahun penjara federal."],
    "sesudahnya": ["Rezim kripto baru."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
