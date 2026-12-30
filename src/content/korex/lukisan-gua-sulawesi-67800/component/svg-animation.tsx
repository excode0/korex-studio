import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Lukisan Gua Sulawesi — Seni Tertua Manusia 67.800 Tahun" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function LukisanGuaSulawesi67800Diagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TERTUA DI DUNIA" note="SULAWESI · 67.800 THN" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M300 230 C320 180 410 180 425 230 C415 260 310 260 300 230 Z" fill={a} stroke={dir.panel} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="345" cy="215" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="380" cy="215" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>67.800 TAHUN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>67.800</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="REKOR BERGESER" note="TAHUN SENI TERTUA (RIBU)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SULAWESI</text><rect x="210" y="100" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>67.8</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SPANYOL</text><rect x="210" y="152" width={453 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="675" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>66.8</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="TAFSIR BRUMM" note="BUKAN LEDAKAN EROPA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>GAGASAN LAMA</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>BUKTI BARU</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Terkonsentrasi di Eropa</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Menyebar sejak Afrika</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="STENSIL TANGAN" note="PIGMEN DI DINDING" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M300 230 C320 180 410 180 425 230 C415 260 310 260 300 230 Z" fill={a} stroke={dir.panel} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="345" cy="215" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="380" cy="215" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>67.800 TAHUN</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>TANGAN</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SIDIK TUBUH PURBA</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="2026" note="TEMUAN TERBESAR BBC" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DITANGGALKAN</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BARU</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>67.800</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TAHUN</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>INDONESIA</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PUSAT CERITA</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="SENI TERTUA DI SULAWESI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M300 230 C320 180 410 180 425 230 C415 260 310 260 300 230 Z" fill={a} stroke={dir.panel} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="345" cy="215" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="380" cy="215" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>67.800 TAHUN</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>67.800</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>TAHUN LALU</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="MASIH BANYAK DINDING" note="BAB BELUM DIBACA" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M300 230 C320 180 410 180 425 230 C415 260 310 260 300 230 Z" fill={a} stroke={dir.panel} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="345" cy="215" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="380" cy="215" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>67.800 TAHUN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>SULAWESI</text>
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

export const SvgAnimation = LukisanGuaSulawesi67800Diagram;
