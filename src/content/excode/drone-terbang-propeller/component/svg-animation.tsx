import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/quadcopter.jpg";
const PHOTO = assetUrl(photo1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Drone — Terbang dengan Miring dan Imbang" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function DroneTerbangPropellerDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="TERBANG DENGAN MIRING" note="4 PROPELLER" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="300" y="180" width="120" height="55" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="285" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="285" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PITCH · ROLL · YAW</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>QUAD</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="MIRING = KEMUDI" note="PITCH DAN ROLL" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>DATAR</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>CONDONG</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Diam di tempat</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Maju</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="DAGANG KECEPATAN MOTOR" note="4 MOTOR" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>DEPAN CEPAT</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>BELAKANG LAMBAT</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>MAJU</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="PID KOREKSI" note="RIBUAN KALI PER DETIK" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="300" y="180" width="120" height="55" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="285" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="285" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PITCH · ROLL · YAW</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>PID</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>IMU MEMBACA GUNCANGAN</text>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="TANPA SAYAP" note="STABILITAS AKTIF" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>PESAWAT</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>DRONE</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Stabil alami</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Komputer stabilizer</text>
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="JAWABAN" note="MIRING TERHITUNG" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}><rect x="300" y="180" width="120" height="55" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="285" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="285" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PITCH · ROLL · YAW</text></g><text x="360" y="205" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="84" fill={a} opacity={p2}>PID</text><text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="14" fill={mt} opacity={p2}>SOFTWARE DENGAN PROPELLER</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="KENDARAAN KERJA" note="SURVEI DAN KIRIM" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} /><g opacity={p2}><rect x="300" y="180" width="120" height="55" rx="2.5" fill={"none"} stroke={"none"} strokeWidth="a" opacity={p2} /><circle cx="285" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="165" r="22" fill={"none"} stroke={a2} strokeWidth="2.5" opacity={p2} /><circle cx="285" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><circle cx="435" cy="250" r="22" fill={"none"} stroke={iv} strokeWidth="2.5" opacity={p2} /><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>PITCH · ROLL · YAW</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>KERJA</text>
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

export const SvgAnimation = DroneTerbangPropellerDiagram;
