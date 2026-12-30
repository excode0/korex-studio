import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PARADOKS OL BERS", "HARUS TERANG"],
    "bab-2": ["13,8 M", "CAHAYA BELUM TIBA"],
    "bab-3": ["PERLUASAN", "MERAH"],
    "bab-4": ["BUKTI KOSMOLOGI", "GELAP"],
    "vonis": ["13,8 M TAHUN", "MENGEMBANG"],
    "sesudahnya": ["TERUS DIUKUR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
