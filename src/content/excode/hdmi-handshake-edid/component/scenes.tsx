import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["EDID KIRIM", "DAFTAR KEMAMPUAN"],
    "bab-2": ["COCOK BERSAMA", "FORMAT TERTINGGI"],
    "bab-3": ["KUNCI KONTEN", "IZIN ALIR"],
    "bab-4": ["KEDIP HITAM", "PROSES NEGO"],
    "vonis": ["EDID"],
    "sesudahnya": ["HANDSHAKE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
