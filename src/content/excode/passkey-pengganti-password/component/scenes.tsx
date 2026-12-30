import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PRIVAT DI PERANGKAT", "PUBLIK DI SERVER"],
    "bab-2": ["ANTI PHISHING", "ORIGIN"],
    "bab-3": ["2019", "2022 MASSAL"],
    "bab-4": ["LOKAL", "TANPA KIRIM"],
    "vonis": ["WEBAUTHN", "FIDO2"],
    "sesudahnya": ["TANPA SANDI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
