import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/danau-toba-sumatra-utara.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Danau Toba — Kawah Raksasa Seluas Pulau" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function DanauTobaKawahRaksasaDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="DANAU TERLUAS" note="1.100+ KM²" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><ellipse cx="360" cy="205" rx="260" ry="86" fill={dir.panel} stroke={a2} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="180" ry="54" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><ellipse cx="360" cy="205" rx="86" ry="28" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="322" y="168" width="76" height="20" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAMOSIR DI TENGAH</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>100 KM</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="TIGA LAPIS" note="DANAU–PULAU–DANAU" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DANAU SIDIHONI</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>PULAU SAMOSIR</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DANAU TOBA</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="LETUSAN SUPER" note="±74.000 TAHUN LALU" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><ellipse cx="360" cy="205" rx="260" ry="86" fill={dir.panel} stroke={a2} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="180" ry="54" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><ellipse cx="360" cy="205" rx="86" ry="28" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="322" y="168" width="76" height="20" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAMOSIR DI TENGAH</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>VEI 8</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>ABU TERSEBAR SAMPAI INDIA</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DARI KALDERA KE DANAU" note="PROSES RIBUAN TAHUN" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>LETUSAN</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>±74 RB THN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="270" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="270" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="270" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>RUNTUH</text><text x="270" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KALDERA</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="450" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="450" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="450" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TERISI AIR</text><text x="450" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>RIBUAN THN</text></g><g opacity={interpolate(t, [56, 80], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>4</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DANAU</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>HARI INI</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="SEBERAPA BESAR TOBA" note="PANJANG (KM) PERBANDINGAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>TOBA</text><rect x="210" y="100" width={329 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="551" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>100</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SINGAPURA</text><rect x="210" y="152" width={138 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="360" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>42</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>BALI</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>140</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="GUNUNG YANG JADI DANAU" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><ellipse cx="360" cy="205" rx="260" ry="86" fill={dir.panel} stroke={a2} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="180" ry="54" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><ellipse cx="360" cy="205" rx="86" ry="28" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="322" y="168" width="76" height="20" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAMOSIR DI TENGAH</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>1.100+ KM²</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DANAU VULKANIK TERLUAS DI DUNIA</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="GEOPARK TOBA" note="DIJAGA DAN DIKUNJUNGI" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><ellipse cx="360" cy="205" rx="260" ry="86" fill={dir.panel} stroke={a2} strokeWidth="3" opacity={p2} /><ellipse cx="360" cy="205" rx="180" ry="54" fill={"none"} stroke={a} strokeWidth="2" opacity={p2} /><ellipse cx="360" cy="205" rx="86" ry="28" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="322" y="168" width="76" height="20" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SAMOSIR DI TENGAH</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>GEOPARK</text>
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

export const SvgAnimation = DanauTobaKawahRaksasaDiagram;
