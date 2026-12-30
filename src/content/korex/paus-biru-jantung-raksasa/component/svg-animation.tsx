import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Paus Biru — Jantung Sebesar Mobil Kecil" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function PausBiruJantungRaksasaDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="HEWAN TERBESAR" note="±30 M PEMAKAN KRIL" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M160 230 C260 180 450 180 560 230 C450 275 260 275 160 230 Z" fill={a} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="245" cy="222" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M330 255 L315 295 M430 255 L445 295" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±30 METER</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>±30 M</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SEBESAR APA" note="PANJANG (M)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>PAUS BIRU</text><rect x="210" y="100" width={345 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="567" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>30</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>BOEING 737</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>40</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>GIRAF</text><rect x="210" y="204" width={63 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="285" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>5.5</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="JANTUNG RAKSASA" note="PERKIRAAN SPESIMEN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M160 230 C260 180 450 180 560 230 C450 275 260 275 160 230 Z" fill={a} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="245" cy="222" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M330 255 L315 295 M430 255 L445 295" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±30 METER</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±180 KG</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SEBESAR MOBIL KECIL</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DETAK DIREM" note="MENYELAM DALAM · 2019" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MENYELAM</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DETAK TURUN</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>±8/MENIT</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>HEMAT</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>OKSIGEN</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="PARADOKS RAKSASA" note="MAKANAN TERKECIL" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>UKURAN</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>MAKANAN</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Terbesar pernah hidup</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Kril mungil</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="JANTUNG TERBESAR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M160 230 C260 180 450 180 560 230 C450 275 260 275 160 230 Z" fill={a} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="245" cy="222" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M330 255 L315 295 M430 255 L445 295" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±30 METER</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±180 KG</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>POMPA SEBESAR MOBIL KECIL</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PULIH PELAN" note="DILINDUNGI" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M160 230 C260 180 450 180 560 230 C450 275 260 275 160 230 Z" fill={a} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="245" cy="222" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M330 255 L315 295 M430 255 L445 295" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>±30 METER</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>170+ TON</text>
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

export const SvgAnimation = PausBiruJantungRaksasaDiagram;
