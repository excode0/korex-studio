import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["NEGO DISI", "SEPAKAT DULU"],
    "bab-2": ["PILIH PROFIL", "AMAN BERSAMA"],
    "bab-3": ["PANAS TURUN", "DAYA DISESUAIKAN"],
    "bab-4": ["E-MARKER KABEL", "PESERTA KETIGA"],
    "vonis": ["USB-PD"],
    "sesudahnya": ["NEGO WATT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
