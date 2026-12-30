import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gunung-krakatau.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Krakatau 1883 — Ledakan yang Didengar Satu Planet" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function Krakatau1883Diagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="LEDakan 1883" note="27 AGUSTUS 1883" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><polygon points="250,250 470,250 430,150 360,96 290,150" fill={a} stroke={a2} strokeWidth="3" opacity={p2} /><polygon points="360,96 430,150 360,150" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><circle cx="360" cy="180" r="34" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><path d="M250 250 C300 210 330 235 360 205 C390 175 420 210 470 250" fill={"none"} stroke={iv} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KALDERA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>4.800 KM</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PULAU YANG RUNTUH" note="SEBELUM → SESUDAH" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>PUNCAK LAMA</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>TUBUH GUNUNG</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>KALDERA DI BAWAH LAUT</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="TINGGI TSUNAMI" note="DALAM METER (CATATAN)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>ANYER</text><rect x="210" y="100" width={237 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="459" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>18</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>PANDEGLANG</text><rect x="210" y="152" width={315 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="537" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>24</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>LAMPUNG</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>35</text></g>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="BUNYI MENGELILINGI BUMI" note="BAROGRAF GLOBAL" dir={dir} w={w} h={h} at={at}>
          <circle cx="360" cy="205" r="58" fill={a} opacity={p2} /><text x="360" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dir.ink}>1883</text><circle cx="360" cy="205" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={0.6 * p2} /><circle cx="360" cy="87" r="13" fill={iv} opacity={p2} /><text x="360" y="121" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>PERTH</text><circle cx="462" cy="264" r="13" fill={iv} opacity={p2} /><text x="462" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>RODRIGUES</text><circle cx="258" cy="264" r="13" fill={iv} opacity={p2} /><text x="258" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>BATAVIA</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="LANGIT MERAH" note="1883–1888" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><polygon points="250,250 470,250 430,150 360,96 290,150" fill={a} stroke={a2} strokeWidth="3" opacity={p2} /><polygon points="360,96 430,150 360,150" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><circle cx="360" cy="180" r="34" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><path d="M250 250 C300 210 330 235 360 205 C390 175 420 210 470 250" fill={"none"} stroke={iv} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KALDERA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>-1,2°C?</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>TAKSIRAN PENURUNAN SUHU GLOBAL — BERBEDA ANTARA STUDI</text>
        </Shell>
      );
    case "bab-5":
      return (
        <Shell title="LAHIRNYA ANAK KRAKATAU" note="1927–1930 MUNCUL" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1927</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DI BAWAH LAUT</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1928</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MAKIN DANGKAL</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1930</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DI ATAS LAUT</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="DULU DAN SEKARANG" note="GUNUNG YANG SAMA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>1883</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>SEKARANG</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Letusan VEI 6 · Tsunami raksasa · Kaldera terbentuk</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Anak Krakatau aktif · 300+ meter · Masih tumbuh</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="TAMAN NASIONAL" note="LABORATORIUM ALAM" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><polygon points="250,250 470,250 430,150 360,96 290,150" fill={a} stroke={a2} strokeWidth="3" opacity={p2} /><polygon points="360,96 430,150 360,150" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><circle cx="360" cy="180" r="34" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><path d="M250 250 C300 210 330 235 360 205 C390 175 420 210 470 250" fill={"none"} stroke={iv} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KALDERA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>300+ M</text>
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

export const SvgAnimation = Krakatau1883Diagram;
