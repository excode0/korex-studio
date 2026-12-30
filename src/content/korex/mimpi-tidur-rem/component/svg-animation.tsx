import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Mimpi — Bioskop Malam di Tidur REM" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function MimpiTidurRemDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BIOSKOP MALAM" note="TIDUR REM · 1953" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><circle cx="360" cy="200" r="82" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><circle cx="328" cy="185" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="392" cy="185" r="10" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>REM ±90 MENIT</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>REM</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="1953" note="MATA BERGERAK CEPAT" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITEMUKAN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIBANGUNKAN</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MIMPI VIVID</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DINAMAI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>REM</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="PARADOKS REM" note="OTAK AKTIF, TUBUH DIAM" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>OTAK</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>OTOT</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Mirip terjaga</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Lumpuh sementara</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="SIKLUS ±90 MENIT" note="Porsi REM MEMBESAR KE PAGI" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>AWAL MALAM</text><rect x="210" y="100" width={115 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="337" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>10</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>TENGAH</text><rect x="210" y="152" width={230 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="452" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>20</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>DEKAT PAGI</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>40</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="UNTUK APA?" note="PERTANYAAN TERBUKA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="200" r="82" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><circle cx="328" cy="185" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="392" cy="185" r="10" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>REM ±90 MENIT</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>?</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>EMOSI · MEMORI · SAMPINGAN</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="FASE REM 1953" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="200" r="82" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><circle cx="328" cy="185" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="392" cy="185" r="10" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>REM ±90 MENIT</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±90 MENIT</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SIKLUS SEMALAM</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="MASIH DIPETAKAN" note="LAB TIDUR MODERN" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><circle cx="360" cy="200" r="82" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><circle cx="328" cy="185" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="392" cy="185" r="10" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>REM ±90 MENIT</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>EEG</text>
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

export const SvgAnimation = MimpiTidurRemDiagram;
