import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["05.45", "air keras"],
    "bab-2": ["Singapura", "buta"],
    "bab-3": ["dua tahun", "spekulasi"],
    "bab-4": ["2 tahun", "1 tahun", "penghinaan"],
    "bab-5": ["pemesan", "tidak pernah masuk berkas"],
    "vonis": ["Pelaku lapangan: 2 tahun."],
    "sesudahnya": ["Mata kiri Novel."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
