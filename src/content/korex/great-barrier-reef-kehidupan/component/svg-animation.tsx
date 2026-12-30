import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/polip-karang.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Great Barrier Reef — Kota Karang Terbesar di Bumi" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function GreatBarrierReefKehidupanDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TERBESAR DI BUMI" note="QUEENSLAND" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M120 250 C240 210 320 265 430 220 C500 192 570 240 620 205" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="250" cy="230" r="22" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="430" cy="220" r="30" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="545" cy="215" r="18" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>2.300+ KM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>2.300 KM</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SKALA RAKSASA" note="UKURAN (PERBANDINGAN)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>PANJANG KM</text><rect x="210" y="100" width={365 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="587" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>2300</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>TERUMBU</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>2900</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>PULAU</text><rect x="210" y="204" width={143 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="365" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>900</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="ARSITEK KECIL" note="POLIP → TERUMBU" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>POLIP</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MILYARAN</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>KERANGKA</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KAPUR</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>TERUMBU</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>RIBUAN TAHUN</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="KOTA YANG HIDUP" note="RIBUAN SPESIES" dir={dir} w={w} h={h} at={at}>
          <circle cx="360" cy="205" r="58" fill={a} opacity={p2} /><text x="360" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dir.ink}>TERUMBU</text><circle cx="360" cy="205" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={0.6 * p2} /><circle cx="360" cy="87" r="13" fill={iv} opacity={p2} /><text x="360" y="121" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>IKAN</text><circle cx="478" cy="205" r="13" fill={iv} opacity={p2} /><text x="478" y="239" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>KURA-KURA</text><circle cx="360" cy="323" r="13" fill={iv} opacity={p2} /><text x="360" y="357" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>DUYUNG</text><circle cx="242" cy="205" r="13" fill={iv} opacity={p2} /><text x="242" y="239" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>HIU</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="SEHAT VS MEMUCAT" note="SUHU AIR NAIK" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SEHAT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>MEMUCAT</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Alga di dalam · Warna cerah</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Alga keluar · Karang lapar</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="STRUKTUR HIDUP TERBESAR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M120 250 C240 210 320 265 430 220 C500 192 570 240 620 205" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="250" cy="230" r="22" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="430" cy="220" r="30" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="545" cy="215" r="18" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>2.300+ KM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>2.300+ KM</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DILIHAT DARI ORBIT</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="WARISAN DUNIA" note="SEJAK 1981" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M120 250 C240 210 320 265 430 220 C500 192 570 240 620 205" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="250" cy="230" r="22" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="430" cy="220" r="30" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="545" cy="215" r="18" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>2.300+ KM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>UNESCO</text>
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

export const SvgAnimation = GreatBarrierReefKehidupanDiagram;
