import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "±1.642 meter",
    "5× Menara Eiffel",
    "Terdalam di dunia"
  ],
  "bab-2": [
    "Retakan kerak bumi",
    "Puluhan juta tahun",
    "Melebar tiap tahun"
  ],
  "bab-3": [
    "±1.700 spesies",
    "2/3 endemik",
    "Nerpa"
  ],
  "bab-4": [
    "Beku berbulan-bulan",
    "Es ±1 meter",
    "Retakan berdenyut"
  ],
  "vonis": [
    "Retakan aktif tertua",
    "±20% air tawar dunia"
  ],
  "sesudahnya": [
    "Beku lalu pecah",
    "Tetap hidup di bawah es"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
