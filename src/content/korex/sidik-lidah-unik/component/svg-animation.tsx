import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Lidahmu Juga Punya Sidik — dan Itu Unik" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function SidikLidahUnikDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="SIDIK DI LIDAH" note="POLA UNIK TIAP ORANG" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M230 210 C280 160 440 160 490 210 C440 260 280 260 230 210 Z" fill={dg} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="320" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="198" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="400" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>TONGUE PRINT</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>UNIK</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="TEKSTUR KHAS" note="PAPILA LIDAH" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>PAPILA</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>BENTUK</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>SUSUNAN KHAS</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="DIPINDAI 3D" note="SEJAK 1990-AN" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>POTRET</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>SCAN 3D</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>VOLUME</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>COCOK</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ANTARWAKTU</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="TERLINDUNGI" note="DI DALAM MULUT" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SIDIK JARI</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>LIDAH</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Terbuka dan mudah aus</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Tertutup dan terlindungi</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="BELUM STANDAR" note="MASIH RISET" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M230 210 C280 160 440 160 490 210 C440 260 280 260 230 210 Z" fill={dg} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="320" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="198" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="400" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>TONGUE PRINT</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>RISET</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SIDIK JARI MASIH RAJA</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="TANDA TANGAN LIDAH" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M230 210 C280 160 440 160 490 210 C440 260 280 260 230 210 Z" fill={dg} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="320" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="198" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="400" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>TONGUE PRINT</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>UNIK</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SEPERTI SIDIK JARI</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="PENANTANG TEORITIS" note="BIOMETRIK" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M230 210 C280 160 440 160 490 210 C440 260 280 260 230 210 Z" fill={dg} stroke={dir.panel} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><circle cx="320" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="360" cy="198" r="7" fill={a2} stroke={"none"} strokeWidth="2" opacity={p2} /><circle cx="400" cy="205" r="7" fill={iv} stroke={"none"} strokeWidth="2" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>TONGUE PRINT</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>3D SCAN</text>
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

export const SvgAnimation = SidikLidahUnikDiagram;
