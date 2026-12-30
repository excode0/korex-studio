import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/satoshi-nakamoto.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Blockchain — Buku Besar yang Salinannya di Mana-mana" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function BlockchainBukuBesarDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BUKU TAK BISA DIROBEK" note="2008 NAKAMOTO" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="200" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="320" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="440" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><line x1="280" y1="220" x2="320" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><line x1="400" y1="220" x2="440" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BLOK → BLOK → BLOK</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>2008</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="RANTAI HASH" note="SETIAP BLOK TERKAIT" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BLOK 1</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BLOK 2 — HASH BLOK 1</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BLOK 3 — HASH BLOK 2</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="SALINAN DI MANA-MANA" note="TANPA ADMIN TUNGGAL" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>TERPUSAT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>TERDISTRIBUSI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Satu server kuasa</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Jaringan sepakat</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="2008" note="MAKALAH 9 HALAMAN" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITERBITKAN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>SAMARAN</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>NAKAMOTO</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>BITCOIN</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>LAHIR</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="LEBIH DARI KOIN" note="POLA CATATAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="200" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="320" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="440" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><line x1="280" y1="220" x2="320" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><line x1="400" y1="220" x2="440" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BLOK → BLOK → BLOK</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>BUKU BESAR</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>ASET, SERTIFIKAT, PASOK</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="RANTAI HASH + KONSENSUS" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="200" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="320" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="440" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><line x1="280" y1="220" x2="320" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><line x1="400" y1="220" x2="440" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BLOK → BLOK → BLOK</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>2008</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SALINAN DI MANA-MANA</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PENCIPTANYA MISTERI" note="TAK TERIDENTIFIKASI" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="200" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="320" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="440" y="185" width="80" height="70" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><line x1="280" y1="220" x2="320" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><line x1="400" y1="220" x2="440" y2="220" stroke={dg} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BLOK → BLOK → BLOK</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>?</text>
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

export const SvgAnimation = BlockchainBukuBesarDiagram;
