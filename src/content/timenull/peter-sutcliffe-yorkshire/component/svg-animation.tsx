import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram TIMENULL khusus "Peter Sutcliffe — Yorkshire Ripper 1975–81" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function PeterSutcliffeYorkshireDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="13 KORBAN" note="LEEDS · 1975–80" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="34" fill={iv} opacity={p2}>13</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KORBAN · 1975–80</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>13</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="1975" note="WILMA MCCANN" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>OKT 1975</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PERTAMA</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>5 TAHUN</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BERBURU</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>13</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KORBAN</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="DIINTEROGASI DILEPAS" note="PELUANG HILANG" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>1977–79</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>KRITIK</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Diperiksa, bebas</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Fokus sempit polisi</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="2 JAN 1981" note="SHEFFIELD" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIPERIKSA</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MOBIL</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITANGKAP</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MENGAKUI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>13</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="20 VONIS" note="SEUMUR HIDUP 1981" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="34" fill={iv} opacity={p2}>13</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KORBAN · 1975–80</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>20</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>HUKUMAN BERURUTAN</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="2020" note="WAFAT DI PENJARA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="34" fill={iv} opacity={p2}>13</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KORBAN · 1975–80</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>13</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KORBAN DIAKUI</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="REFORMASI KEPOLISIAN" note="INGGRIS" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="34" fill={iv} opacity={p2}>13</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KORBAN · 1975–80</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>1981</text>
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

export const SvgAnimation = PeterSutcliffeYorkshireDiagram;
