import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KOTAK SURAT", "KUNCI PRIVAT"],
    "bab-2": ["1976", "1977 RSA"],
    "bab-3": ["ENKRIPSI", "TANDA TANGAN"],
    "bab-4": ["HTTPS", "TIAP HARI"],
    "vonis": ["1977", "RSA"],
    "sesudahnya": ["PQC"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
