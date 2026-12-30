import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/hamburan-rayleigh.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Kenapa Langit Biru — Rayleigh Scattering" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function LangitBiruRayleighDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BIRU YANG TERSEBAR" note="RAYLEIGH" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="150" r="44" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M360 194 L250 280 M360 194 L360 295 M360 194 L470 280" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BIRU TERSEBAR</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>BIRU</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PUTIH BERISI SEMUA" note="CAHAYA MATAHARI" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>DI LUAR ATMOSFER</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>DI ATMOSFER</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Putih bersih</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Warna terurai</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="SEBERAPA KUAT TERSEBAR" note="ILUSTRASI RELATIF" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>MERAH</text><rect x="210" y="100" width={92 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="314" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>1</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>HIJAU</text><rect x="210" y="152" width={230 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="452" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>2.5</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>BIRU</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>5</text></g>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="KENAPA BUKAN UNGU" note="MATA + MATAHARI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="150" r="44" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M360 194 L250 280 M360 194 L360 295 M360 194 L470 280" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BIRU TERSEBAR</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>BIRU</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>UNGU KURANG DAN KURANG PEKA</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="SENJA MERAH" note="JALAN LEBIH PANJANG" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>MATAHARI RENDAH</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>JALAN PANJANG</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>MERAH LOLOS</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="HAMBURAN RAYLEIGH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="150" r="44" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M360 194 L250 280 M360 194 L360 295 M360 194 L470 280" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BIRU TERSEBAR</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>λ⁻⁴</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>BIRU ±5X MERAH</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="DIHITUNG SATELIT" note="PENGINDERAAN JAUH" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="150" r="44" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><path d="M360 194 L250 280 M360 194 L360 295 M360 194 L470 280" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BIRU TERSEBAR</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>1871</text>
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

export const SvgAnimation = LangitBiruRayleighDiagram;
