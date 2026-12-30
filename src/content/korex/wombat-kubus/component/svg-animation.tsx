import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/wombat-hidung-telanjang.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Wombat — Hewan yang Membuat Kotoran Kubus" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function WombatKubusDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="KOTORAN KUBUS" note="SATU-SATUNYA DI BUMI" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="250" y="205" width="64" height="64" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="322" y="205" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="285" y="140" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><rect x="360" y="205" width="64" height="64" rx="2" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KUBUS ±2 CM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>KUBUS</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="±2 CM" note="PER KUBUS" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="205" width="64" height="64" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="322" y="205" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="285" y="140" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><rect x="360" y="205" width="64" height="64" rx="2" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KUBUS ±2 CM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±2 CM</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>PULUHAN KUBUS PER MALAM</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="CETAKAN BIOLOGIS" note="USUS ±8 METER" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ELASTIS</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BERBEDA</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>SERAP AIR</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DI UJUNG</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>JADI</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>KUBUS</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DITUMPUK SEBAGAI PENANDA" note="ANTI GELINDING" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BATU</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>KAYU</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>TANAH</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="PENGGALI MALAM" note="MARSUPIAL AUSTRALIA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SIANG</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>MALAM</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Bersembunyi di liang</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Mencari makan · Menumpuk kubus</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="DICETAK, BUKAN DIGULUNG" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="250" y="205" width="64" height="64" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="322" y="205" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="285" y="140" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><rect x="360" y="205" width="64" height="64" rx="2" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KUBUS ±2 CM</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>±2 CM</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KUBUS DARI USUS</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="MENGINSPIRASI INSINYUR" note="REKAYASA BIOLOGIS" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="250" y="205" width="64" height="64" rx="2" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><rect x="322" y="205" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="a2" opacity={p2} /><rect x="285" y="140" width="64" height="64" rx="2" fill={"none"} stroke={"none"} strokeWidth="iv" opacity={p2} /><rect x="360" y="205" width="64" height="64" rx="2" fill={a} stroke={a} strokeWidth="none" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>KUBUS ±2 CM</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>KUBUS</text>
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

export const SvgAnimation = WombatKubusDiagram;
