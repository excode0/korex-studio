import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/karl-von-frisch.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram KOREX khusus "Lebah Menari untuk Menunjukkan Jalan" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function LebahTariGoyangDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="PETA DENGAN TARIAN" note="SUDUT = ARAH" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M300 160 C250 205 300 245 360 205" fill={"none"} stroke={a} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M420 160 C470 205 420 245 360 205" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><line x1="340" y1="185" x2="380" y2="225" stroke={iv} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ANGKA DELAPAN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>8</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="DI SARANG GELAP" note="GETARAN SAJA" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>KEMBALI</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BAWA MAKANAN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="360" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="360" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>MENARI</text><text x="360" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ANGKA 8</text></g><g opacity={interpolate(t, [44, 68], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>3</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>DIIKUTI</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>SENTUHAN</text></g>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="KODE ARAH" note="SUDUT TERHADAP MATAHARI" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SUDUT TARI</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>VERTIKAL SARANG</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>= arah bunga</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>= posisi Matahari</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="DURASI = JARAK" note="ILUSTRASI (DETIK GOYANG)" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>DEKAT</text><rect x="210" y="100" width={77 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="299" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>0.5</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SEDANG</text><rect x="210" y="152" width={230 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="452" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>1.5</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>JAUH</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>3</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="1973" note="NOBEL VON FRISCH" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="205" x2="650" y2="205" stroke={a2} strokeWidth="3" strokeDasharray="7 6" opacity={p2} /><g opacity={interpolate(t, [20, 44], [0, 1], clamp)}><circle cx="90" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="90" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>1</text><text x="90" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>PEMECAHAN KODE</text><text x="90" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PULUHAN TAHUN</text></g><g opacity={interpolate(t, [32, 56], [0, 1], clamp)}><circle cx="630" cy="205" r="17" fill={a} stroke={iv} strokeWidth="2.5" /><text x="630" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="13" fill={dir.ink}>2</text><text x="630" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>NOBEL</text><text x="630" y="280" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>1973</text></g>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="PETA YANG DITARIKAN" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SUDUT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>DURASI</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Arah</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Jarak</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="LOGAT REGIONAL" note="DIALEK ANTARSUBSPESIES" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><path d="M300 160 C250 205 300 245 360 205" fill={"none"} stroke={a} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><path d="M420 160 C470 205 420 245 360 205" fill={"none"} stroke={a2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={p2} /><line x1="340" y1="185" x2="380" y2="225" stroke={iv} strokeWidth="3" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>ANGKA DELAPAN</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>DIALEK</text>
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

export const SvgAnimation = LebahTariGoyangDiagram;
