import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Pisang Itu Berry — Stroberi Bukan" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function PisangBeriBotaniDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="PISANG ITU BERRY" note="STROBERI BUKAN" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M300 170 C260 230 300 270 360 258" fill={"none"} stroke={dg} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M360 258 C415 250 445 215 425 165" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BERRY SEJATI?</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>BERRY?</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="PISANG LULUS" note="DEFINISI BOTANI" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SYARAT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>PISANG</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Satu ovarium</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Memenuhi</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="STROBERI GUGUR" note="BUAH AKSESORI" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>RESEPTAKEL BERDAGING</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BIJI ACHENE DI LUAR</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BUKAN BERRY</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="ANGGOTA TAK TERDUGA" note="LULUS JUGA" dir={dir} w={w} h={h} at={at}>
          <g transform="rotate(-4 155 205)" opacity={p2}><rect x="70" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="155" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="155" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="155" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>ANGGUR</text></g><g transform="rotate(3 360 205)" opacity={p2}><rect x="275" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="360" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="360" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="360" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>TOMAT</text></g><g transform="rotate(-2 565 205)" opacity={p2}><rect x="480" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="565" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="565" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="565" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>PISANG</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="DUA KAMUS" note="BOTANI VS DAPUR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M300 170 C260 230 300 270 360 258" fill={"none"} stroke={dg} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M360 258 C415 250 445 215 425 165" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BERRY SEJATI?</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>2 PERSPEKTIF</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>DEFINISI DEPENDEN SISTEM</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="LABEL BERTUKAR TEMPAT" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>PISANG</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>STROBERI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Berry sejati</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Buah aksesori</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="RASA TAK BERUBAH" note="MEJA MAKAN" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M300 170 C260 230 300 270 360 258" fill={"none"} stroke={dg} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M360 258 C415 250 445 215 425 165" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>BERRY SEJATI?</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>DUA</text>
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

export const SvgAnimation = PisangBeriBotaniDiagram;
