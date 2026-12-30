import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PER BERAT", "±170 MPa"],
    "bab-2": ["HIDROKSIAPATIT", "KOLAGEN"],
    "bab-3": ["TAHAN RETAK", "SERAT KOLAGEN"],
    "bab-4": ["HIDUP", "MEMPERBAIKI DIRI"],
    "vonis": ["±170 MPa", "KOMPOSIT"],
    "sesudahnya": ["INSPIRASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
