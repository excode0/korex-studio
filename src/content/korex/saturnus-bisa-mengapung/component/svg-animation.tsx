import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/saturnus.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Saturnus Bisa Mengapung — Jika Ada Bak Raksasa" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function SaturnusBisaMengapungDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="LEBIH RINGAN DARI AIR" note="0,687 G/CM³" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="205" r="62" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="190" ry="34" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>0,687 G/CM³</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>0,687</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="MASSA JENIS (CAL)" note="AIR = 1,0" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SATURNUS</text><rect x="210" y="100" width={58 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="280" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>0.69</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>AIR</text><rect x="210" y="152" width={84 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="306" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>1.0</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>BUMI</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>5.5</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="RAKSASA GAS" note="TIDAK ADA PERMUKAAN" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>ATMOSFER</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>INTI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Hidrogen-helium</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Padat di dalam</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="CINCINNYA" note="SEBAR VS TEBAL" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>LEBAR KM (RIBU)</text><rect x="210" y="100" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>280</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>TEBAL M</text><rect x="210" y="152" width={16 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="238" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>10</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="BAK HIPOTETIS" note="ILUSTRASI SAJA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="205" r="62" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="190" ry="34" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>0,687 G/CM³</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>MENGAPUNG</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SECARA PRINSIP</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="LEBIH RINGAN DARI AIR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="205" r="62" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="190" ry="34" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>0,687 G/CM³</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>0,687</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SATU-SATUNYA PLANET GABUS</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="DIPETAKAN CASSINI" note="2004–2017" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="205" r="62" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="190" ry="34" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>0,687 G/CM³</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>CASSINI</text>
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

export const SvgAnimation = SaturnusBisaMengapungDiagram;
