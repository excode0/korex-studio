import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Pohon Ek — Hotel Ribuan Spesies Alam" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function PohonEkRibuanSpesiesDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 52], [0.2, 1], clamp);
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.11);
  void p; void pulse;
  switch (chapter.id) {
    case "prolog":
      return (
        <Shell title="HOTEL RIBUAN SPESIES" note="SATU POHON EK SAJA" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>RIBUAN</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HOTEL SPESIES</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>EK</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SETIAP BAGIAN RUMAH" note="PENGHUNI KHUSUS" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DAUN ULAT KHUSUS</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BATANG KUMBANG KHUSUS</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BUNGA PENYERBUK KHUSUS</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="HUJAN BIJI" note="MAKANAN HUTAN PENUH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>RIBUAN</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HOTEL SPESIES</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>ACORN</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>RIBUAN JATUH</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="BERONGGA BERSARANG" note="BURUNG MAMALIA KECIL" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>CABANG BERLUBANG</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>RUMAH BURUNG</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>LUMUT JAMUR</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="KOTA EKOLOGI" note="LENGKAP SATU POHON" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>RIBUAN</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HOTEL SPESIES</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>POHON EK</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>UMUR PANJANG</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="KUNCI EKOSISTEM" note="HUTAN TEMPERATE" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>RIBUAN</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HOTEL SPESIES</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>OAK</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>TERKAYA ALAM</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="HOTEL RIBUAN KAMAR" note="DI HUTAN SEDANG" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>RIBUAN</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HOTEL SPESIES</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>EK</text>
        </Shell>
      );
    default:
      return (
        <Shell title={chapter.headline.toUpperCase().slice(0, 38)} note="" dir={dir} w={w} h={h} at={at}>
          <text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="30" fill={a}>{chapter.headline}</text>
        </Shell>
      );
  }
}

export const SvgAnimation = PohonEkRibuanSpesiesDiagram;
