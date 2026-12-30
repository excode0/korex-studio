import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Cielo Drive", "Sharon Tate"],
    "bab-2": ["LaBianca", "HELTER SKELTER"],
    "bab-3": ["Helter Skelter", "Bugliosi"],
    "bab-4": ["seumur hidup", "bukan eksekusi"],
    "bab-5": ["2017", "83 tahun"],
    "vonis": ["Seumur hidup, bukan mati."],
    "sesudahnya": ["Helter Skelter belum usai dibaca."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
