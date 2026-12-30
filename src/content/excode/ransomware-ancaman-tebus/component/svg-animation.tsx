import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ransomware.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Ransomware — Bandit yang Mengunci Datamu Sendiri" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function RansomwareAncamanTebusDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="DATA DISANDERA" note="ENKRIPSI + TEBUSAN" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="285" y="160" width="150" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="dg" opacity={p2} /><text x="360" y="215" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={dg} opacity={p2}>TERKUNCI</text><text x="360" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>TEBUSAN?</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ENKRIPSI PENYANDERA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>TERKUNCI</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="MASUK BIASA" note="PHISHING DAN KREDENSIAL" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>PHISHING</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>GERAK PELAN</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DI JARINGAN</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>ENKRIPSI</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BABAK AKHIR</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="KUNCI DI PENYERANG" note="FILE JADI TEKS ACAK" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SEBELUM</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>SESUDAH</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Terbaca pemilik</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Blok tak terbaca</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="BAYAR BUKAN JAMINAN" note="OTORITAS TAK MENGANJURKAN" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="285" y="160" width="150" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="dg" opacity={p2} /><text x="360" y="215" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={dg} opacity={p2}>TERKUNCI</text><text x="360" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>TEBUSAN?</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ENKRIPSI PENYANDERA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>?</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>BISA BIAYAI SERANGAN LAGI</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="JALAN PULANG" note="PERTAHANAN NYATA" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>BACKUP OFFLINE</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DIUJI</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="270" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="270" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="270" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>PATCHING</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="450" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="450" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="450" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MFA</text><text x="450" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>+</text></g><g opacity={interpolate(t, [56, 80], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>4</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>SEGMENTASI</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="BACKUP ADALAH KUNCI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="285" y="160" width="150" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="dg" opacity={p2} /><text x="360" y="215" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={dg} opacity={p2}>TERKUNCI</text><text x="360" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>TEBUSAN?</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ENKRIPSI PENYANDERA</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>BACKUP</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>BUKAN TEBUSAN</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="INDUSTRI KEJAHATAN" note="RANTAI PASOK RANSOM" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="285" y="160" width="150" height="100" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="dg" opacity={p2} /><text x="360" y="215" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="18" fill={dg} opacity={p2}>TERKUNCI</text><text x="360" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>TEBUSAN?</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ENKRIPSI PENYANDERA</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>LAYANAN</text>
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

export const SvgAnimation = RansomwareAncamanTebusDiagram;
