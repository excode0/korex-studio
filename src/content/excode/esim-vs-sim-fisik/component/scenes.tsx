import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KARTU PLASTIK", "ERA FISIK"],
    "bab-2": ["TERSOLDER", "TANPA TRAY"],
    "bab-3": ["QR PROVISIONING", "MENIT SAJA"],
    "bab-4": ["TRANSFER DIGITAL", "TERGANTUNG OPERATOR"],
    "vonis": ["ESIM"],
    "sesudahnya": ["TANPA TRAY"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
