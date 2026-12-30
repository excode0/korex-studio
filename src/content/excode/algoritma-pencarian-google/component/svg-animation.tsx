import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Cara Kerja Algoritma Pencarian — Mesin yang Membaca Web" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function AlgoritmaPencarianGoogleDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="MEMBACA SELURUH WEB" note="SEBELUM KAU BERTANYA" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>INDEKS</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PENCARIAN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>INDEKS</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PERAYAPAN" note="TAUTAN KE TAUTAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>BOT</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MENGIKUTI</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>HALAMAN</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERSIMPAN</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>INDEKS</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BERTUMBUH</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="INDEKS RAKSASA" note="KATA DAN KONTEKS" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>JUDUL KATA TAUTAN</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>KONTEKS SEMANTIK</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>SIAP DICARI</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="SINYAL PEMERINGKAT" note="RATUSAN BERSAMAAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>Relevansi</text><rect x="210" y="100" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>9</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>Kualitas tautan</text><rect x="210" y="152" width={358 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="580" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>7</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>Kecepatan muat</text><rect x="210" y="204" width={256 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="478" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>5</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="PAGERANK" note="WARISAN TAUTAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>INDEKS</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PENCARIAN</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>TAUT</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SUARA KEPERCAYAAN</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="TIGA TAHAP" note="RAYAP INDEKS PERINGKAT" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>RAYAP</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>2</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>INDEKS</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>3</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PERINGKAT</text></g>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="JAWABAN SEDETIK" note="BACAAN SEBELUMNYA LAMA" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>INDEKS</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PENCARIAN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>DETIK</text>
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

export const SvgAnimation = AlgoritmaPencarianGoogleDiagram;
