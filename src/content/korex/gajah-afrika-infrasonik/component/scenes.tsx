import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DI BAWAH 20HZ", "TAK TERDENGAR"],
    "bab-2": ["KOTAK SUARA", "GETAR LAMBAT"],
    "bab-3": ["LEWAT TANAH", "KAKI MENDENGAR"],
    "bab-4": ["TERHUBUNG JAUH", "SOSIAL TAK TERLIHAT"],
    "vonis": ["INFRASONIK"],
    "sesudahnya": ["SEISMIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
