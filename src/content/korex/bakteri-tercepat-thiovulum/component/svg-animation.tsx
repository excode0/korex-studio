import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Bakteri Tercepat — Berenang Nyaris Mach 2" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function BakteriTercepatThiovulumDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TERCEPAT DI MIKROBA" note="2 MM/DETIK · 2026" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><circle cx="360" cy="205" r="54" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M315 185 L300 160 M345 165 L335 140 M380 165 L390 140 M405 185 L420 160" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>900 FLAGELA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>2 MM/D</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="DUA KALI REKOR" note="KECEPATAN (MM/DETIK)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>REKOR LAMA</text><rect x="210" y="100" width={230 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="452" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>1</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>ST-3 BARU</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>2</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="900 CAMBUK" note="FLAGELA PENGUnited" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="205" r="54" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M315 185 L300 160 M345 165 L335 140 M380 165 L390 140 M405 185 L420 160" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>900 FLAGELA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>900</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>FLAGELA PER SEL</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="MEMBRAN BERLIPAT" note="SERAP BAHAN BAKAR" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>LIPAT</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MEMBRAN</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>SERAP</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>OKSIGEN+SULFUR</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>GERAK</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>FRENETIK</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="MENARI SEKAWANAN" note="TIRAI KOLEKTIF" dir={dir} w={w} h={h} at={at}>
          <circle cx="360" cy="205" r="58" fill={a} opacity={p2} /><text x="360" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dir.ink}>ST-3</text><circle cx="360" cy="205" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={0.6 * p2} /><circle cx="360" cy="87" r="13" fill={iv} opacity={p2} /><text x="360" y="121" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>TIRAI</text><circle cx="462" cy="264" r="13" fill={iv} opacity={p2} /><text x="462" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>KAWANAN</text><circle cx="258" cy="264" r="13" fill={iv} opacity={p2} /><text x="258" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>GELOMBANG</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="TERCEPAT 2026" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="205" r="54" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M315 185 L300 160 M345 165 L335 140 M380 165 L390 140 M405 185 L420 160" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>900 FLAGELA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>ST-3</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>THIOVULUM CITATUM</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="REKOR BARU" note="MENUNGGU TELAAH" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><circle cx="360" cy="205" r="54" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M315 185 L300 160 M345 165 L335 140 M380 165 L390 140 M405 185 L420 160" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>900 FLAGELA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>2026</text>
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

export const SvgAnimation = BakteriTercepatThiovulumDiagram;
