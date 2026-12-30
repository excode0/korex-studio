import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/monotremata.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Platipus — Mamalia yang Berparuh Listrik" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function PlatipusIndraListrikDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="MAMALIA BERPARUH" note="1799 DIKIra PALSU" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><ellipse cx="330" cy="205" rx="120" ry="64" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="455" cy="205" rx="86" ry="52" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><circle cx="300" cy="190" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M170 240 C130 265 110 250 130 230" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PARUH LISTRIK</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>PLATIPUS</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="1799" note="SPESIMEN PERTAMA" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TIBA DI INGGRIS</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIKIra JAHITAN</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TERNYATA ASLI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ASLI</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="MATA LISTRIK" note="ELEKTROResepSI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><ellipse cx="330" cy="205" rx="120" ry="64" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="455" cy="205" rx="86" ry="52" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><circle cx="300" cy="190" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M170 240 C130 265 110 250 130 230" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PARUH LISTRIK</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±40 RB</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>ELEKTROResePTOR DI PARUH</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="MAMALIA ANEH" note="MONOTREMATA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SEPERTI REPTIL</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>SEPERTI MANUSIA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Bertelur</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Menyusui anak</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="TAJI BERBISA" note="JANTAN · MUSIM KAWIN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><ellipse cx="330" cy="205" rx="120" ry="64" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="455" cy="205" rx="86" ry="52" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><circle cx="300" cy="190" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M170 240 C130 265 110 250 130 230" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PARUH LISTRIK</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>BISA</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>TAJI KAKI BELAKANG</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="BERTELUR + MENYUSUI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><ellipse cx="330" cy="205" rx="120" ry="64" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="455" cy="205" rx="86" ry="52" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><circle cx="300" cy="190" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M170 240 C130 265 110 250 130 230" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PARUH LISTRIK</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±40 RB</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>RESEPTOR LISTRIK DI PARUH</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PALSU? BUKAN" note="ASLI DAN UNIK" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><ellipse cx="330" cy="205" rx="120" ry="64" fill={dir.panel} stroke={a} strokeWidth="3" opacity={p2} /><ellipse cx="455" cy="205" rx="86" ry="52" fill={"none"} stroke={a2} strokeWidth="3" opacity={p2} /><circle cx="300" cy="190" r="10" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M170 240 C130 265 110 250 130 230" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PARUH LISTRIK</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>ASLI</text>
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

export const SvgAnimation = PlatipusIndraListrikDiagram;
