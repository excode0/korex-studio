import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "GPU vs CPU — Seribu Kaki di Satu Kepala" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function GpuVsCpuParalelDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="SEDIKIT VS RIBUAN" note="CPU VS GPU" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="275" cy="190" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="315" cy="190" r="8" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="380" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="295" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>CPU</text><text x="425" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>GPU</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>GPU</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PELARI CEPAT" note="CPU UNTUK LOGIKA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>CPU</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>SIFATNYA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Sedikit inti · Sangat cepat</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Logika bercabang · Latensi rendah</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="RIBUAN TANGAN" note="PARALEL MASSAL" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>PIKSEL</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>KONKUREN</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>MENARIK MULUS</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="2007 CUDA" note="DARI GAMBAR KE AI" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>CUDA LAHIR</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MATRIKS AI</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>COCOK</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>GPU JADI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MESIN AI</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="DUO" note="BUKAN DUEL" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>CPU</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>GPU</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Memimpin</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Hitung massal</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="SPESIALISASI GANDA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="275" cy="190" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="315" cy="190" r="8" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="380" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="295" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>CPU</text><text x="425" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>GPU</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>DUO</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DUA-DUANYA DIBUTUHKAN</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="KOMODITAS STRATEGIS" note="ERA AI" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="275" cy="190" r="8" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="315" cy="190" r="8" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><rect x="380" y="165" width="90" height="90" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><text x="295" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>CPU</text><text x="425" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={mt} opacity={p2}>GPU</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>AI</text>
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

export const SvgAnimation = GpuVsCpuParalelDiagram;
