import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/segitiga-karang.png";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Raja Ampat — Laut Paling Kaya di Planet Ini" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function RajaAmpatSurgaLautDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="PUSAT LAUT DUNIA" note="PAPUA BARAT DAYA" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M120 260 C220 180 300 280 360 205 C420 130 520 250 620 170" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="220" cy="220" r="26" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="205" r="34" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="500" cy="215" r="24" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SEGITIGA KARANG</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>1.500+</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="EMPAT RAJA" note="PULAU UTAMA" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>WAIGEO</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="270" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="270" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="270" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>BATANTA</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="450" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="450" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="450" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>SALAWATI</text></g><g opacity={interpolate(t, [56, 80], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>4</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MISOOL</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="EPISENTRUM" note="SEGITIGA KARANG" dir={dir} w={w} h={h} at={at}>
          <circle cx="360" cy="205" r="58" fill={a} opacity={p2} /><text x="360" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dir.ink}>RAJA AMPAT</text><circle cx="360" cy="205" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={0.6 * p2} /><circle cx="360" cy="87" r="13" fill={iv} opacity={p2} /><text x="360" y="121" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>KARANG</text><circle cx="462" cy="264" r="13" fill={iv} opacity={p2} /><text x="462" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>IKAN</text><circle cx="258" cy="264" r="13" fill={iv} opacity={p2} /><text x="258" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>LARVA</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="RIBUAN IKAN" note="SURVEI TERUMBU" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M120 260 C220 180 300 280 360 205 C420 130 520 250 620 170" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="220" cy="220" r="26" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="205" r="34" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="500" cy="215" r="24" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SEGITIGA KARANG</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>1.500+</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SEKITAR SEPEREMPAT IKAN LAUT DUNIA</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="BAHAN BAKAR EKOSISTEM" note="ARUS PASIFIK" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ARUS</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>NUTRIEN</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>LARVA</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DATANG</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>TERUMBU</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TUMBUH</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="PUSAT KEHIDUPAN LAUT" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M120 260 C220 180 300 280 360 205 C420 130 520 250 620 170" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="220" cy="220" r="26" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="205" r="34" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="500" cy="215" r="24" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SEGITIGA KARANG</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±¼</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DARI SELURUH IKAN LAUT, HANYA DI SINI</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="TERUS DITEMUKAN" note="SURVEI BARU" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M120 260 C220 180 300 280 360 205 C420 130 520 250 620 170" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="220" cy="220" r="26" fill={a} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="205" r="34" fill={dg} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="500" cy="215" r="24" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>SEGITIGA KARANG</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>SPESIES BARU</text>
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

export const SvgAnimation = RajaAmpatSurgaLautDiagram;
