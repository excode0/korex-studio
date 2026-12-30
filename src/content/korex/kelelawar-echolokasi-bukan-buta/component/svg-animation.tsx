import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Kelelawar Tidak Buta — Mereka Melihat dengan Suara" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function KelelawarEcholokasiBukanButaDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BUKAN BUTA" note="MELIHAT DENGAN SUARA" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M270 190 C320 160 400 160 450 190" fill={"none"} stroke={a} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M290 215 C330 195 390 195 430 215" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>20–100 KHZ</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>SONAR</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="MITOS BAHASA" note="BUKAN ANATOMI" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>IDIOM</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>FAKTA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>'Buta seperti kelelawar'</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Mata berfungsi</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="DI ATAS DENGAR KITA" note="KHZ (ILUSTRASI)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>BATAS MANUSIA</text><rect x="210" y="100" width={92 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="314" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>20</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>PANGGILAN KELELAWAR</text><rect x="210" y="152" width={460 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="682" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>100</text></g>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="PETA DARI GEMA" note="SONAR ALAMI" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PANGGIL</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ULTRASONIK</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PANTUL</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>GEMA</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PETA</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>3D MALAM</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="DUA SISTEM INDRA" note="KAYA INDRA KELELAWAR" dir={dir} w={w} h={h} at={at}>
          <g transform="rotate(-4 155 205)" opacity={p2}><rect x="70" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="155" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="155" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="155" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>MATA</text></g><g transform="rotate(3 360 205)" opacity={p2}><rect x="275" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="360" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="360" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="360" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>SONAR</text></g><g transform="rotate(-2 565 205)" opacity={p2}><rect x="480" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="565" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="565" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="565" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>HIDUNG</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="MITOS, BUKAN ANATOMI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M270 190 C320 160 400 160 450 190" fill={"none"} stroke={a} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M290 215 C330 195 390 195 430 215" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>20–100 KHZ</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>20–100</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KHZ SONAR KELELAWAR</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="DITIRU SONAR BUATAN" note="BIOMIMETIK" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M270 190 C320 160 400 160 450 190" fill={"none"} stroke={a} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M290 215 C330 195 390 195 430 215" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>20–100 KHZ</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>SONAR</text>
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

export const SvgAnimation = KelelawarEcholokasiBukanButaDiagram;
