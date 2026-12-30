import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Lake Herman", "Faraday"],
    "bab-2": ["Zodiac", "sandi"],
    "bab-3": ["Berryessa", "lambang"],
    "bab-4": ["Paul Stine", "terakhir"],
    "bab-5": ["340", "51 tahun"],
    "bab-6": ["belum terpecahkan", "Allen"],
    "vonis": ["Tidak ada vonis. Tidak ada nama resmi."],
    "sesudahnya": ["Sandi yang menunggu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
