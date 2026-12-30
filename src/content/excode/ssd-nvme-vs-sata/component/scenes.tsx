import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["WARISAN SATA", "600 MB/DETIK"],
    "bab-2": ["JALUR PCIe", "LEBAR TINGGI"],
    "bab-3": ["64K ANTRIAN", "PARALEL PENUH"],
    "bab-4": ["BOOT DETIKAN", "TERASA NYATA"],
    "vonis": ["NVME"],
    "sesudahnya": ["PCIe"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
