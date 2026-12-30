import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ssd-nand-flash.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "SSD vs HDD — Chip Senyap vs Piringan Berputar" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function SsdVsHddPutarDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="PUTAR VS DIAM" note="HDD VS SSD" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="300" cy="205" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><rect x="390" y="175" width="120" height="60" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="300" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>HDD PUTAR</text><text x="450" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>SSD DIAM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>SSD</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PIRINGAN MENARI" note="HDD MEKANIK" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>PUTAR</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>7200 RPM</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>LUNCUR</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>LENGAN</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>BACA</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MAGNETIK</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="CHIP DIAM" note="SSD FLASH" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>HDD</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>SSD</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Bergerak</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Tanpa gerak</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="HARGA PER TB (ILUSTRASI)" note="MAYORITAS PASAR" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>HDD</text><rect x="210" y="100" width={153 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="375" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>1</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SSD</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>3</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="TAHAN GUNCANGAN" note="SSD TANPA PIRINGAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="300" cy="205" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><rect x="390" y="175" width="120" height="60" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="300" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>HDD PUTAR</text><text x="450" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>SSD DIAM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>AMAN</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>JATUH BUKAN DRAMA</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="DUA PERAN" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SSD</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>HDD</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Sistem dan aplikasi</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Arsip massal</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="NVMe MEMPERLEBAR" note="JURANG KECEPATAN" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="300" cy="205" r="52" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><rect x="390" y="175" width="120" height="60" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="300" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>HDD PUTAR</text><text x="450" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={mt} opacity={p2}>SSD DIAM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>NVMe</text>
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

export const SvgAnimation = SsdVsHddPutarDiagram;
