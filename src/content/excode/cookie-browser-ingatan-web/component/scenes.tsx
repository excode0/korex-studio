import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SET-COOKIE", "DIKIRIM BALIK"],
    "bab-2": ["1994", "NETSCAPE"],
    "bab-3": ["PIHAK KETIGA", "DIBATASI"],
    "bab-4": ["HAPUS", "SESI HILANG"],
    "vonis": ["1994", "SET-COOKIE"],
    "sesudahnya": ["DIBATASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
