import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ENKRIPSI BERBIAYA", "CPU KERJA"],
    "bab-2": ["SERVER JAUH", "LATENSI NAIK"],
    "bab-3": ["WireGuard RINGAN", "OVERHEAD KECIL"],
    "bab-4": ["JAM SIBUK", "SERVER PENUH"],
    "vonis": ["3 PENYEBAB"],
    "sesudahnya": ["PILIH TEPAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
