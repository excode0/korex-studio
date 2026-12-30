import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIARAN PENEMUAN", "DAFTAR NAMA"],
    "bab-2": ["KUNCI BERSAMA", "NEGOSIASI AMAN"],
    "bab-3": ["79 KANAL", "1600 LOMPAT/DTK"],
    "bab-4": ["BLE HEMAT", "BERTAHUN BATERAI"],
    "vonis": ["BLUETOOTH"],
    "sesudahnya": ["2,4 GHZ"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
