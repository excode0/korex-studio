import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tiga-jantung-gurita.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Gurita — Tiga Jantung dan Darah Biru" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function GuritaTigaJantungDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TIGA JANTUNG" note="DARAH BIRU" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="165" r="58" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M320 205 C300 260 250 275 225 255" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M355 218 C345 275 330 295 305 285" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M390 218 C405 275 440 295 420 260" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M410 205 C445 250 485 260 505 235" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>3 JANTUNG</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>3</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SISTEM DISTRIBUSI" note="DUA UNTUK INSANG" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>JANTUNG x2</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>INSANG</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>OKSIGEN</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DIAMBIL</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>JANTUNG x1</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>TUBUH</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="MERAH VS BIRU" note="BESI VS TEMBAGA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>MANUSIA</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>GURITA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Hemoglobin besi · Warna merah</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Hemosianin tembaga · Warna biru</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DI MANA NEURON?" note="PERKIRAAN (% DISTRIBUSI)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>DI LENGAN</text><rect x="210" y="100" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>66</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>DI OTAK PUSAT</text><rect x="210" y="152" width={237 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="459" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>34</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="TUMBUH LAGI" note="REGENERASI LENGAN" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>HILANG</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TUMBUH</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MINGGUAN</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>LENGKAP</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BERBULAN-BULAN</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="DARAH BIRU + 3 JANTUNG" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><circle cx="360" cy="165" r="58" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M320 205 C300 260 250 275 225 255" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M355 218 C345 275 330 295 305 285" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M390 218 C405 275 440 295 420 260" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M410 205 C445 250 485 260 505 235" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>3 JANTUNG</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>BIRU</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>HEMOSIANIN BERBASIS TEMBAGA</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="MODEL KECERDASAN" note="RISET SARAF" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><circle cx="360" cy="165" r="58" fill={"none"} stroke={a} strokeWidth="3" opacity={p2} /><path d="M320 205 C300 260 250 275 225 255" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M355 218 C345 275 330 295 305 285" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M390 218 C405 275 440 295 420 260" fill={"none"} stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M410 205 C445 250 485 260 505 235" fill={"none"} stroke={a2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>3 JANTUNG</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>8 LENGAN</text>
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

export const SvgAnimation = GuritaTigaJantungDiagram;
