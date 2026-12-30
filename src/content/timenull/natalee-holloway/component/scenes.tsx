import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Aruba", "menghilang"],
    "bab-2": ["dibebaskan", "bukti kurang"],
    "bab-3": ["Flores", "Lima"],
    "bab-4": ["28 tahun", "Peru"],
    "bab-5": ["2023", "bukan vonis"],
    "vonis": ["Divonis membunuh Flores. Holloway: mengaku, belum divonis."],
    "sesudahnya": ["Aruba yang menunggu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
