import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/komodo-raksasa.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Komodo — Kadal Terbesar yang Beracun" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function KomodoKadalTerbesarDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="KADAL TERBESAR" note="NTT · INDONESIA" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M150 240 C240 200 480 200 570 240" fill={"none"} stroke={a} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M570 240 C610 235 640 250 660 235" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="185" cy="225" r="12" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M150 240 L120 215 M150 240 L115 250" fill={"none"} stroke={dg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>3 METER</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>±3 M</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SEBESAR APA?" note="PERBANDINGAN PANJANG (M)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>KOMODO</text><rect x="210" y="100" width={276 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="498" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>3</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>NILE CROCODILE</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>5</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>MANUSIA</text><rect x="210" y="204" width={156 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="378" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>1.7</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="CARA MENCium" note="LIDAH BERCABANG" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="118" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>JILAT</text><text x="118" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>UDARA</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="210" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="268" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>TANGKAP</text><text x="268" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PARTIKEL</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="360" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="418" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ORGAN</text><text x="418" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PENCiuman</text></g><g opacity={interpolate(t, [50, 76], [0, 1], clamp)}><rect x="510" y="150" width="116" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="568" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>LACAK</text><text x="568" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KILOMETER</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="STRATEGI BERBURU" note="HEMAT ENERGI" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>INTAI</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>SERANG</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>IKUTI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MANGSA LEMAH</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="DULU VS KINI" note="SOAL BISA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>DULU</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>KAJIAN MODERN</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Dianggap infeksi · Air liur kotor</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Kelenjar bisa nyata · Melemahkan mangsa</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="TERBESAR + BERACUN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M150 240 C240 200 480 200 570 240" fill={"none"} stroke={a} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M570 240 C610 235 640 250 660 235" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="185" cy="225" r="12" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M150 240 L120 215 M150 240 L115 250" fill={"none"} stroke={dg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>3 METER</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±3 M</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KADAL TERBESAR YANG MASIH HIDUP</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="DILINDUNGI" note="TAMAN NASIONAL" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M150 240 C240 200 480 200 570 240" fill={"none"} stroke={a} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M570 240 C610 235 640 250 660 235" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="185" cy="225" r="12" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M150 240 L120 215 M150 240 L115 250" fill={"none"} stroke={dg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt} opacity={p2}>3 METER</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>RIBUAN EKOR</text>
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

export const SvgAnimation = KomodoKadalTerbesarDiagram;
