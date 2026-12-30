import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LAYAR MATI", "TETAP BEKERJA"],
    "bab-2": ["WAKELOCK MACET", "TERJAGA TERUS"],
    "bab-3": ["TERBANGUN KECIL", "MENUMPUK BESAR"],
    "bab-4": ["DOZE AKTIF", "PETA PENGURAS"],
    "vonis": ["LATAR BELAKANG"],
    "sesudahnya": ["CEK STATISTIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
