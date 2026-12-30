import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PINDAHKAN PANAS", "BUKAN CIPTAKAN"],
    "bab-2": ["KOMPRESOR", "GAS PANAS"],
    "bab-3": ["KATUP EKSPANSI", "DINGIN SEKETIKA"],
    "bab-4": ["SERAP KALOR", "UDARA SEJUK"],
    "vonis": ["SIKLUS AC"],
    "sesudahnya": ["PINDAH KALOR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
