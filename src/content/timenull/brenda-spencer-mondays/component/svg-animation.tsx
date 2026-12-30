import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram TIMENULL khusus "Brenda Spencer — Aku Tak Suka Hari Senin" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function BrendaSpencerMondaysDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="SENIN BERDARAH" note="SAN DIEGO · 1979" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>1979</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PAGI SEKOLAH" note="29 JAN 1979" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TEMBAK</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DARI SEBERANG</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>KEPALA SEKOLAH</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TEWAS</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>ANAK</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERLUKA</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="I DON'T LIKE" note="MONDAYS" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>SENIN</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KUTIPAN TAHANAN</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="1980" note="MENGAKU BERSALAH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>25+</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SEUMUR HIDUP</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="DITOLAK" note="PEMBEBASAN BERKALI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>TOLAK</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SIDANG DEMI SIDANG</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="25-SEUMUR" note="KUNCIAN HUKUMAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>1980</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SAMPAI KINI</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="SENIN ABADI" note="INGATAN CLEVELAND" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>1979</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAN DIEGO</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>1979</text>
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

export const SvgAnimation = BrendaSpencerMondaysDiagram;
