import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KATA SANDI BOCOR", "SATU KUNCI"],
    "bab-2": ["TAHU", "MILIK", "DIRI"],
    "bab-3": ["SMS LEMAH", "TOTP LEBIH KUAT"],
    "bab-4": ["EMAIL BANK DULU", "AUTHENTICATOR"],
    "vonis": ["2FA"],
    "sesudahnya": ["AKTIFKAN 2FA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
