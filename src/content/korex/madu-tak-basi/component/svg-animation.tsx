import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/madu-mesir-kuno.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Madu — Makanan yang Hampir Tak Pernah Basi" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function MaduTakBasiDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="HAMPIR TAK BASI" note="MESIR KUNO" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="320" y="150" width="80" height="110" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="320" y="150" width="80" height="28" rx="2" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="16" fill={iv} opacity={p2}>aw 0,6</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HAMPIR TAK BASI</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>3.000+</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="POT MAKAM" note="RIBUAN TAHUN" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIGALI</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MESIR</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITUANG</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MASIH CAIR</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TERCATAT</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>POPULER</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="TERLALU KERING" note="AKTIVITAS AIR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="320" y="150" width="80" height="110" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="320" y="150" width="80" height="28" rx="2" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="16" fill={iv} opacity={p2}>aw 0,6</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HAMPIR TAK BASI</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>aw 0,6</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>MIKROBA BUTUH LEBIH BANYAK AIR</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DUA PERTAHANAN" note="KIMIA MADU" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>ASAM</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>PEROKSIDA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>pH 3,2–4,5</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Hasil enzim lebah</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="BUKAN ABADI MUTLAK" note="RASA BERUBAH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="320" y="150" width="80" height="110" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="320" y="150" width="80" height="28" rx="2" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="16" fill={iv} opacity={p2}>aw 0,6</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HAMPIR TAK BASI</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>RIBUAN THN</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>AMAN KIMIAWI, DINILAI AHLI</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="AIR SEDIKIT + ASAM + PEROKSIDA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="320" y="150" width="80" height="110" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="320" y="150" width="80" height="28" rx="2" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="16" fill={iv} opacity={p2}>aw 0,6</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HAMPIR TAK BASI</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>AWET</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>RESEP LEBAH</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="DIPELAJARI MEDIS" note="ANTIMIKROBA ALAMI" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="320" y="150" width="80" height="110" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="320" y="150" width="80" height="28" rx="2" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="16" fill={iv} opacity={p2}>aw 0,6</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>HAMPIR TAK BASI</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>MADU</text>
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

export const SvgAnimation = MaduTakBasiDiagram;
