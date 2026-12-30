import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Edit Gambar Berlapis — Satu Foto Menjadi Banyak Lapisan" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function EditGambarBerlapisAiDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="SATU FOTO BANYAK LAPISAN" note="8 DES 2026" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="270" y="165" width="180" height="105" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="285" y="185" width="150" height="22" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="285" y="215" width="110" height="22" rx="1.5" fill={dir.panel} stroke={dir.panel} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>LAYER EDITABLE</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>LAYER</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="8 DES 2026" note="GOOGLE MERILIS" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>RILIS</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>NANO BANANA 3</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>OBJEK</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PRESISI</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MASK</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>SKETSA PROMPT</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="TUMPUKAN LEMBAR" note="FOTO DIPECAH" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>LATAR</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>OBJEK</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>TEKS</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="PNG TRANSPARAN" note="OBJEK DICABUT" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>OBJEK</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>KOMPOSISI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Terisolasi utuh</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Tak berubah</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="SVG BERLAPIS" note="TEKS TETAP HIDUP" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="270" y="165" width="180" height="105" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="285" y="185" width="150" height="22" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="285" y="215" width="110" height="22" rx="1.5" fill={dir.panel} stroke={dir.panel} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>LAYER EDITABLE</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>SVG</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>MASIH BISA DISUNTING</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="LAPISAN EDITABLE" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="270" y="165" width="180" height="105" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="285" y="185" width="150" height="22" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="285" y="215" width="110" height="22" rx="1.5" fill={dir.panel} stroke={dir.panel} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>LAYER EDITABLE</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>2026</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>FOTO JADI LEMBARAN</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="STANDAR BARU EDITOR" note="PECAH OTOMATIS" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="270" y="165" width="180" height="105" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><rect x="285" y="185" width="150" height="22" rx="1" fill={a2} stroke={a2} strokeWidth="none" opacity={p2} /><rect x="285" y="215" width="110" height="22" rx="1.5" fill={dir.panel} stroke={dir.panel} strokeWidth="iv" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>LAYER EDITABLE</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>LAYER</text>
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

export const SvgAnimation = EditGambarBerlapisAiDiagram;
