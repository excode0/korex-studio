import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/batu-biru-preseli.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Stonehenge — Lingkaran Batu yang Belum Selesai Dibaca" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function StonehengeBatuMisteriusDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BATU DARI WALES" note="±240 KM JAUHNYA" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="270" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="424" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="258" y="128" width="204" height="28" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>240 KM DARI WALES</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>±240 KM</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PERJALANAN BATU" note="PRESELI → Wiltshire" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITAMBANG</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>WALES</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIANGKUT</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>240 KM</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITEGAKKAN</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>WILTSHIRE</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="DIBANGUN BERTAHAP" note="±1000 TAHUN" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>PARIT AWAL</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>LINGKARAN KECIL</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>TRILITHON RAKSASA</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="TIGA HIPOTESIS" note="BELUM TERPUTUSKAN" dir={dir} w={w} h={h} at={at}>
          <g transform="rotate(-4 155 205)" opacity={p2}><rect x="70" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="155" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="155" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="155" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>KUBURAN</text></g><g transform="rotate(3 360 205)" opacity={p2}><rect x="275" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="360" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="360" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="360" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>ASTRONOMI</text></g><g transform="rotate(-2 565 205)" opacity={p2}><rect x="480" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="565" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="565" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="565" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>SEMBUH</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="MASIH DIPERDEBATKAN" note="DATA BARU TERUS DATANG" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="270" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="424" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="258" y="128" width="204" height="28" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>240 KM DARI WALES</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>?</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>FUNGSI UTAMA BELUM FINAL</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="BATU JAUH, FUNGSI MISTERIUS" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="270" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="424" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="258" y="128" width="204" height="28" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>240 KM DARI WALES</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±240 KM</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DARI PRESELI KE WILTSHIRE</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="WARISAN DUNIA" note="SOLSTIS TIAP TAHUN" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="270" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="424" y="150" width="26" height="130" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="258" y="128" width="204" height="28" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>240 KM DARI WALES</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>UNESCO</text>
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

export const SvgAnimation = StonehengeBatuMisteriusDiagram;
