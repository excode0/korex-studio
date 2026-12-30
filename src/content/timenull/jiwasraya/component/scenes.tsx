import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["saham", "risiko"],
    "bab-2": ["gagal bayar", "belasan triliun"],
    "bab-3": ["seumur hidup", "kasasi"],
    "bab-4": ["restrukturisasi", "Rp 16,8 triliun"],
    "vonis": ["Seumur hidup untuk dua nama."],
    "sesudahnya": ["Pensiunan menunggu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
