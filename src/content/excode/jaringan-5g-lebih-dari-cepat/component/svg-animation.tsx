import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "5G — Bukan Sekadar Lebih Cepat" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function Jaringan5gLebihDariCepatDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="BUKAN SEKADAR CEPAT" note="TIGA JANJI 5G" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M250 250 C300 200 420 200 470 250" fill={"none"} stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M275 275 C320 235 400 235 445 275" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={mt} opacity={p2}>5G</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>5G</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="TIGA KELUARGA" note="IMT-2020" dir={dir} w={w} h={h} at={at}>
          <g transform="rotate(-4 155 205)" opacity={p2}><rect x="70" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="155" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="155" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="155" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>eMBB</text></g><g transform="rotate(3 360 205)" opacity={p2}><rect x="275" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="360" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="360" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="360" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>URLLC</text></g><g transform="rotate(-2 565 205)" opacity={p2}><rect x="480" y="128" width="170" height="154" rx="8" fill={iv} stroke={a} strokeWidth="2.5" /><circle cx="565" cy="178" r="26" fill="none" stroke={a2} strokeWidth="3" /><text x="565" y="186" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="17" fill={dg}>?</text><text x="565" y="240" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>mMTC</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="MENUNJUK BUKAN SEBAR" note="BEAMFORMING" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ANTENA MASIF</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>BERKAS</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERARAH</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PERANGKAT</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TERTUNJUK</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="FREKUENSI MENENTUKAN" note="WATAK BERBEDA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SUB-6</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>MMWAVE</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Jauh, sedang</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Dekat, sangat cepat</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="LATENSI JADI FITUR" note="URLLC" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><path d="M250 250 C300 200 420 200 470 250" fill={"none"} stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M275 275 C320 235 400 235 445 275" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={mt} opacity={p2}>5G</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>ms</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>KONTROL WAKTU-NYATA</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="TIGA JANJI SEKALIGUS" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>CEPAT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>PRESISI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>eMBB</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>URLLC + mMTC</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="6G DIBAYANGKAN" note="RISET SUDAH JALAN" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><path d="M250 250 C300 200 420 200 470 250" fill={"none"} stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M275 275 C320 235 400 235 445 275" fill={"none"} stroke={a2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={mt} opacity={p2}>5G</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>6G</text>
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

export const SvgAnimation = Jaringan5gLebihDariCepatDiagram;
