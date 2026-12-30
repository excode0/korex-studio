import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["WARNA ABSTRAK", "PELANGI BATANG"],
    "bab-2": ["KELUPAS TAHUNAN", "WARNA BARU"],
    "bab-3": ["USIA WARNA", "GRADASI TERLIHAT"],
    "bab-4": ["HUJAN TROPIS", "ANOMALI KELUARGA"],
    "vonis": ["PELANGI"],
    "sesudahnya": ["WARNA-WARNI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
