import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
const PHOTO = "";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Diagram EXCODE khusus "Autentikasi Dua Faktor — Kata Sandi Saja Tidak Cukup" — motif digambar dari spesifikasi visual topik ini (lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */
export function AutentikasiDuaFaktor2faDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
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
        <Shell title="DUA KUNCI" note="BUKAN SATU LAGI" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>2FA</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>DUA FAKTOR</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>2FA</text>
        </Shell>
      );
    case "bab-1":
      return (
        <Shell title="SATU KUNCI RAPUH" note="KATA SANDI BOCOR" dir={dir} w={w} h={h} at={at}>
          <polygon points="145,118 575,118 549,158 171,158" fill={a} opacity={0.92 * p2} /><text x="360" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DIPAKAI ULANG</text><polygon points="162,164 558,164 532,204 188,204" fill={a2} opacity={0.92 * p2} /><text x="360" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>DICURI MASSAL</text><polygon points="179,210 541,210 515,250 205,250" fill={dg} opacity={0.92 * p2} /><text x="360" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={dir.ink}>SATU KUNCI JEBOL</text>
        </Shell>
      );
    case "bab-2":
      return (
        <Shell title="JENIS BERBEDA" note="TAHU MILIK DIRI" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>TAHU</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>MILIK</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Kata sandi</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Authenticator</text>
        </Shell>
      );
    case "bab-3":
      return (
        <Shell title="KEKUATAN KODE" note="SMS VS TOTP" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [16, 42], [0, 1], clamp)}><text x="40" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>SMS</text><rect x="210" y="100" width={138 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="360" y="118" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>3</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><text x="40" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>Authenticator TOTP</text><rect x="210" y="152" width={368 * p} height="26" rx="6" fill={a2} opacity="0.92" /><text x="590" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>8</text></g><g opacity={interpolate(t, [36, 62], [0, 1], clamp)}><text x="40" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>Kunci fisik</text><rect x="210" y="204" width={460 * p} height="26" rx="6" fill={a} opacity="0.92" /><text x="682" y="222" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a}>10</text></g>
        </Shell>
      );
    case "bab-4":
      return (
        <Shell title="NYALAKAN MANA BISA" note="MULAI DARI EMAIL" dir={dir} w={w} h={h} at={at}>
          <g opacity={interpolate(t, [14, 40], [0, 1], clamp)}><rect x="60" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="143" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>EMAIL</text><text x="143" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>DAN BANK</text></g><g opacity={interpolate(t, [26, 52], [0, 1], clamp)}><rect x="260" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a2} strokeWidth="2.5" /><text x="343" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>AUTHENTICATOR</text><text x="343" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PILIH ITU</text></g><g opacity={interpolate(t, [38, 64], [0, 1], clamp)}><rect x="460" y="150" width="166" height="104" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" /><text x="543" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="14" fill={iv}>SELESAI</text><text x="543" y="218" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>LEBIH AMAN</text></g><circle cx={130 + ((frame * 3 + 0) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 47) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 94) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 141) % 470)} cy="135" r="5" fill={a} opacity={p2} /><circle cx={130 + ((frame * 3 + 188) % 470)} cy="135" r="5" fill={a} opacity={p2} /><line x1="60" y1="135" x2="660" y2="135" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.5*p2} />
        </Shell>
      );
    case "vonis":
      return (
        <Shell title="DUA JENIS BUKTI" note="GERBANG KEDUA" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="86" width="318" height="238" rx="12" fill={dir.panel} stroke={a} strokeWidth="2.5" opacity={p2} /><rect x="366" y="86" width="318" height="238" rx="12" fill={dir.inkDeep} stroke={a2} strokeWidth="2.5" opacity={p2} /><text x="195" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a} opacity={p2}>SATU</text><text x="525" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="15" fill={a2} opacity={p2}>DUA</text><text x="195" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Rentan bocor</text><text x="525" y="168" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fill={iv} opacity={p2}>Jauh lebih aman</text>
        </Shell>
      );
    case "sesudahnya":
      return (
        <Shell title="AKTIFKAN HARI INI" note="PERBAIKAN TERCEPAT" dir={dir} w={w} h={h} at={at}>
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} /><g opacity={p2}><rect x="250" y="160" width="220" height="120" rx="2.5" fill={dir.panel} stroke={dir.panel} strokeWidth="a" opacity={p2} /><text x="360" y="205" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>2FA</text><text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt} opacity={p2}>DUA FAKTOR</text></g><text x="360" y="330" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>AKUN</text>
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

export const SvgAnimation = AutentikasiDuaFaktor2faDiagram;
