import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram TIMENULL khusus "Mark Personette — 47 Tahun, DNA di Sungai Keringat" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function MarkPersonetteMarissaHarveyDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="47 TAHUN MENUNGGU" note="SAN FRANCISCO · 1978" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><circle cx="360" cy="205" r="30" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>DNA → NAMA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>47 THN</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="1978" note="SUTRO HEIGHTS" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>27 MAR</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BERKUDA</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>28 MAR</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DITEMUKAN</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>BUKTI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DAUN+ANTING</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="PROFIL TANPA NAMA" note="AWAL 2000-AN" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="118" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>DNA</text><text x="118" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DI SWEATER</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="210" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="268" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PERMEN KARET</text><text x="268" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KERING</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="360" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="418" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>TANPA NAMA</text></g><g opacity={interpolate(t, [50, 76], [0, 1], clamp)}><rect x="510" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="568" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>BUKU DITUTUP</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="2021 GENEALOGI" note="SAMPAH DENVER" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>SILSILAH</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>GENETIK</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>NAMA</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PERSONETTE</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DNA SAMPAH</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>COCOK</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="2025" note="JURI MENYATAKAN BERSALAH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><circle cx="360" cy="205" r="30" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>DNA → NAMA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>2025</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>47 TAHUN SETELAH KEJADIAN</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="SEBELUM VONIS PIDANA" note="TERDAKWA DIVONIS BERSALAH" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>1978</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>2025</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Profil tanpa nama</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Nama dan vonis</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PIDANA MENYUSUL" note="17 DES 2025 TERJADWAL" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><circle cx="360" cy="205" r="30" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>DNA → NAMA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>7–SEUMUR</text>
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

export const SvgAnimation = MarkPersonetteMarissaHarveyDiagram;
