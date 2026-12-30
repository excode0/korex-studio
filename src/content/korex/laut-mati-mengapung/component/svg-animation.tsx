import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/laut-mati.webp";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Laut Mati — Tempat Orang Mengapung Tanpa Usaha" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function LautMatiMengapungDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TERENDAH DI DARAT" note="-430 M · GARAM ±34%" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M140 230 C240 200 480 200 580 230" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="360" cy="215" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={iv} opacity={p2}>-430</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±34% GARAM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>-430 M</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="TERENDAH" note="PERMUKAAN DARATAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M140 230 C240 200 480 200 580 230" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="360" cy="215" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={iv} opacity={p2}>-430</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±34% GARAM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>-430 M</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DI BAWAH PERMUKAAN LAUT</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="GARAMNYA" note="% GARAM (PERBANDINGAN)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>AIR TAWAR</text><rect x="210" y="100" width={1 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="223" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>0.05</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>LAUT BIASA</text><rect x="210" y="152" width={47 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="269" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>3.5</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>LAUT MATI</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>34</text></g>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="KENAPA MENGAPUNG" note="MASSA JENIS" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>AIR BIASA</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>AIR ASIN</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Ringan · Tubuh tenggelam</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Pekat dan berat · Tubuh terangkat</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="MENYUSUT" note="BEBERAPA DEKADE" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>PENGUAPAN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="270" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="270" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="270" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>ALIRAN BERKURANG</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="450" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="450" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="450" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>PERMUKAAN TURUN</text></g><g opacity={interpolate(t, [56, 80], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>4</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>AMBLESAN TEPI</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="TERENDAH + TERASIN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M140 230 C240 200 480 200 580 230" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="360" cy="215" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={iv} opacity={p2}>-430</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±34% GARAM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±34%</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SEPULUH KALI LAUT BIASA</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PERHATIAN LINGKUNGAN" note="DANAU YANG BERUBAH" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M140 230 C240 200 480 200 580 230" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="360" cy="215" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={iv} opacity={p2}>-430</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±34% GARAM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>-430 M</text>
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

export const SvgAnimation = LautMatiMengapungDiagram;
