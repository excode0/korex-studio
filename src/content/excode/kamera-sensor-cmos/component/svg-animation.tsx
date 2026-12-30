import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Kamera Digital — Sensor yang Menghitung Cahaya" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function KameraSensorCmosDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="MENGHITUNG CAHAYA" note="CMOS" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="270" y="160" width="180" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="295" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="330" y="185" width="30" height="30" rx="1" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><rect x="365" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="400" y="185" width="30" height="30" rx="1" fill={dg} stroke={dg} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>RGGB</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>CMOS</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="FOTON JADI ANGKA" note="SUMUR FOTODIODA" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>FOTON</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MASUK</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>MUATAN</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERKUMPUL</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ANGKA</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERBACA</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="WARNA DIPILAH" note="FILTER RGGB BAYER" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>MERAH</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>HIJAU</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BIRU</text><polygon points="196,256 524,256 498,296 222,296" fill={a2} opacity={0.92 * p2} /><text x="360" y="284" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DEMOSAIC</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="ANGKA JADI GAMBAR" note="PROSESOR KAMERA" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TEGANGAN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>ADC</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DIGITAL</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>GAMBAR</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>UTUH</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="BUKAN MEGAPIKSEL SAJA" note="UKURAN PIKSEL PENTING" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>BANYAK PIKSEL</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>PIKSEL BESAR</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Kecil-kecil</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Banyak foton</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="ARITMETIKA CAHAYA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="270" y="160" width="180" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="295" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="330" y="185" width="30" height="30" rx="1" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><rect x="365" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="400" y="185" width="30" height="30" rx="1" fill={dg} stroke={dg} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>RGGB</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>RGGB</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>FILTER BAYER DI TIAP PIKSEL</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="MULTI-FRAME AI" note="TEBAKAN CERDAS" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="270" y="160" width="180" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="295" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="330" y="185" width="30" height="30" rx="1" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><rect x="365" y="185" width="30" height="30" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="400" y="185" width="30" height="30" rx="1" fill={dg} stroke={dg} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>RGGB</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>AI</text>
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

export const SvgAnimation = KameraSensorCmosDiagram;
