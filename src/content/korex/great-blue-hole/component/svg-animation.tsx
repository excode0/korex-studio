import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/great-blue-hole.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PHOTO = assetUrl(photo1);

/** Diagram KOREX Great Blue Hole — kartu sinematik hangat, angka besar, pembanding konkret. */
export function GreatBlueHoleDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [18, 56], [0.2, 1], clamp);
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.11);
  const rise = interpolate(t, [30, 80], [0, 1], clamp);

  switch (chapter.id) {
    case "prolog":
      return (
        <Shell title="LUBANG BIRU DI KARIBIA" note="LIGHTHOUSE REEF · BELIZE" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="18" y="64" width="684" height="282" preserveAspectRatio="xMidYMid slice" opacity={0.55 * p2} />
          <rect x="18" y="64" width="684" height="282" rx="12" fill={dir.inkDeep} opacity={0.28} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx="360" cy="205" r={64 + i * 34 + 8 * pulse} fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={(0.42 - i * 0.1) * p2} />
          ))}
          <circle cx="360" cy="205" r="56" fill="none" stroke={a} strokeWidth="4" opacity={p2} />
          <circle cx="360" cy="205" r="40" fill={dir.inkDeep} opacity={0.82 * p2} />
          <text x="360" y="213" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="34" fill={iv} opacity={p2}>318 M</text>
          <rect x="34" y="78" width="196" height="38" rx="10" fill={dir.inkDeep} opacity={0.82 * p} />
          <text x="48" y="103" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.1em" fill={a2} opacity={p}>DARI UDARA · SEPERTI TINTA</text>
        </Shell>
      );

    case "bab-1":
      return (
        <Shell title="TIGA LAPANGAN BOLA" note="±318 METER" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.42 * p2} />
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.36} />
          <line x1="96" y1="150" x2="624" y2="150" stroke={iv} strokeWidth="3" opacity={p2} />
          <line x1="96" y1="138" x2="96" y2="162" stroke={iv} strokeWidth="3" opacity={p2} />
          <line x1="624" y1="138" x2="624" y2="162" stroke={iv} strokeWidth="3" opacity={p2} />
          <text x="360" y="128" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={a2} opacity={p2}>±318 METER</text>
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={interpolate(t, [26 + i * 10, 42 + i * 10], [0, 1], clamp)}>
              <rect x={158 + i * 136} y="228" width="124" height="74" rx="6" fill="none" stroke={a} strokeWidth="2.5" />
              <line x1={158 + i * 136 + 62} y1="228" x2={158 + i * 136 + 62} y2="302" stroke={a} strokeWidth="1.5" opacity="0.7" />
              <circle cx={158 + i * 136 + 62} cy="265" r="13" fill="none" stroke={a2} strokeWidth="2" />
              <text x={158 + i * 136 + 62} y="325" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={iv}>LAPANGAN {i + 1}</text>
            </g>
          ))}
          <text x="360" y="222" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="17" fill={iv} opacity={p2}>3× LAPANGAN SEPAK BOLA DISUSUN BERDAMPINGAN</text>
        </Shell>
      );

    case "bab-2":
      return (
        <Shell title="GUA ZAMAN ES" note="PERMUKAAN LAUT LEBIH RENDAH" dir={dir} w={w} h={h} at={at}>
          <line x1="34" y1="162" x2="686" y2="162" stroke={a2} strokeWidth="2.5" strokeDasharray="10 8" opacity={0.8} />
          <text x="42" y="150" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2} opacity={0.9}>PERMUKAAN LAUT HARI INI</text>
          <text x="42" y="184" fontFamily={FONT.mono} fontSize="11" fill={mt}>DULU LEBIH RENDAH ±120 M</text>
          {/* daratan purba + gua batu kapur */}
          <rect x="34" y="190" width="652" height="128" rx="4" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <g opacity={p2}>
            <path d="M60 300 C104 252 150 236 214 244 C262 222 330 228 388 244 C448 226 512 246 556 280 C590 292 628 296 660 300 Z" fill={dir.ink} stroke={a2} strokeWidth="2" />
            <path d="M286 300 C290 268 312 250 352 250 C394 250 416 270 420 300 Z" fill={dir.inkDeep} stroke={a} strokeWidth="3" />
            <path d="M316 250 L320 274 M336 250 L338 280 M374 250 L372 278 M394 252 L388 276" stroke={a2} strokeWidth="2" opacity={0.9} />
          </g>
          {[0.2, 0.45, 0.7, 0.9].map((q, i) => {
            const y = 178 + ((frame * 1.6 + i * 60) % 86);
            return <line key={i} x1={310 + i * 26} y1={y} x2={306 + i * 26} y2={y + 10} stroke="#7FB4D8" strokeWidth="2" opacity={(1 - (y - 178) / 90) * 0.8 * p2} />;
          })}
          <text x="360" y="62" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.08em" fill={a2} opacity={p2}>AIR HUJAN MELARUTKAN BATU KAPUR</text>
          <text x="360" y="340" textAnchor="middle" fontFamily={FONT.mono} fontSize="11.5" fill={iv} opacity={p2}>BAGIAN DARI DARATAN · BUKAN LAUT</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="SAAT LAUT NAIK" note="ATAP RUNTUH · TENGGELAM" dir={dir} w={w} h={h} at={at}>
          <rect x="34" y="74" width="652" height="244" fill="#0E2A3D" opacity={0.62 * p2} />
          <line x1="34" y1={190 - 70 * rise} x2="686" y2={190 - 70 * rise} stroke={a2} strokeWidth="3" opacity={0.9} />
          <text x="44" y={180 - 70 * rise} fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2}>LAUT NAIK →</text>
          <g opacity={p2}>
            <path d="M200 214 L520 214 L470 {214 + 94 * rise} L250 {214 + 94 * rise} Z" fill={dir.inkDeep} stroke={a} strokeWidth="3" />
            <path d="M330 214 L348 232 L322 246 L354 264 L340 {214 + 90 * rise}" fill="none" stroke={a2} strokeWidth="2.5" />
            <polygon points="266,214 300,214 284,188" fill={dg} opacity={p2 * (1 - rise * 0.8)} />
            <polygon points="420,214 452,214 438,190" fill={dg} opacity={p2 * (1 - rise * 0.8)} />
          </g>
          <text x="360" y="276" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>AIR DALAM &amp; TENANG · TIDAK BERCAMPUR ARUS</text>
          <path d="M70 112 Q360 88 650 112" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="7 6" opacity={0.7 * (1 - rise * 0.5)} />
          <text x="360" y="102" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ARUS PERMUKAAN TETAP DI ATAS</text>
          <text x="360" y="340" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>KARENA TIDAK BERCAMPUR → WARNA LEBIH GELAP</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="124 METER KE BAWAH" note="SETARA 40 LANTAI" dir={dir} w={w} h={h} at={at}>
          <line x1="40" y1="86" x2="680" y2="86" stroke={a2} strokeWidth="3" />
          <text x="46" y="76" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>PERMUKAAN LAUT</text>
          <rect x="48" y="86" width="184" height="240" fill="none" stroke={dir.ivory} strokeOpacity="0.14" strokeWidth="1.5" />
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i} opacity={p2}>
              <rect x="64" y={94 + i * 23} width="152" height="15" fill={dir.panel} stroke={a} strokeWidth="1.4" />
              <text x="74" y={105 + i * 23} fontFamily={FONT.mono} fontSize="9" fill={mt}>LANTAI {40 - i * 4}</text>
            </g>
          ))}
          <line x1="266" y1="90" x2="266" y2="322" stroke={a} strokeWidth="4" />
          <line x1="254" y1="90" x2="278" y2="90" stroke={a} strokeWidth="4" />
          <line x1="254" y1="322" x2="278" y2="322" stroke={a} strokeWidth="4" />
          <text x="288" y="196" fontFamily={FONT.display} fontWeight="800" fontSize="46" fill={a}>124 M</text>
          <text x="290" y="224" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>DEPTH · ±40 LANTAI</text>
          {/* stalaktit di dinding */}
          <g opacity={p2}>
            <path d="M520 92 L660 92 L660 160 C630 170 610 190 600 226 C590 190 566 172 540 164 C514 176 490 186 468 196 C454 164 420 142 400 140 L400 92 Z" fill={dir.ink} stroke={a2} strokeWidth="2" />
            {[452, 486, 520, 556, 592, 628].map((x, i) => (
              <polygon key={x} points={`${x - 9},118 ${x + 9},118 ${x},${158 + (i % 3) * 22}`} fill={a} opacity={0.95} />
            ))}
            <text x="560" y="252" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={a2}>STALAKTIT</text>
            <text x="560" y="274" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={iv}>HANYA TERBENTUK DI UDARA TERBUKA</text>
          </g>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="JENDELA ZAMAN ES" note="GUA PURBA → DASAR LAUT" dir={dir} w={w} h={h} at={at}>
          <line x1="70" y1="240" x2="650" y2="240" stroke={iv} strokeOpacity="0.3" strokeWidth="2" />
          {[
            { x: 130, label: "GUA DARAT", sub: "ZAMAN ES", on: p },
            { x: 360, label: "LAUT NAIK", sub: "ATAP RUNTUH", on: p2 },
            { x: 590, label: "TERAWETKAN", sub: "SAMPAI KINI", on: interpolate(t, [40, 70], [0, 1], clamp) },
          ].map((s, i) => (
            <g key={i} opacity={s.on}>
              <circle cx={s.x} cy="240" r="12" fill={dir.inkDeep} stroke={a} strokeWidth="4" />
              <text x={s.x} y="204" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="17" fill={iv}>{s.label}</text>
              <text x={s.x} y="272" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={a2}>{s.sub}</text>
            </g>
          ))}
          <path d="M142 240 H348" stroke={a2} strokeWidth="3" strokeDasharray="8 6" />
          <path d="M372 240 H578" stroke={a2} strokeWidth="3" strokeDasharray="8 6" />
          <circle cx="360" cy="132" r="44" fill="none" stroke={a2} strokeWidth="3" opacity={p2} />
          <text x="360" y="140" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="22" fill={a2} opacity={p2}>124 M</text>
          <text x="360" y="316" textAnchor="middle" fontFamily={FONT.mono} fontSize="11.5" fill={mt} opacity={p2}>LUBANG INI ADALAH ARSIP LANDSAKAP PURBA</text>
        </Shell>
      );

    default:
      return (
        <Shell title="WARISAN DUNIA" note="UNESCO · 1996" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="18" y="66" width="684" height="276" preserveAspectRatio="xMidYMid slice" opacity={0.5 * p2} />
          <rect x="18" y="66" width="684" height="276" rx="12" fill={dir.inkDeep} opacity={0.36} />
          <circle cx="360" cy="204" r="86" fill="none" stroke={a} strokeWidth="4" opacity={p2} />
          <circle cx="360" cy="204" r="66" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={p2} />
          <text x="360" y="198" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={iv} opacity={p2}>UNESCO</text>
          <text x="360" y="226" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>LIGHTHOUSE REEF SYSTEM</text>
          <text x="360" y="320" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={iv} opacity={p2}>SETETES TINTA DI ATAS PIRING BIRU</text>
        </Shell>
      );
  }
}

export const SvgAnimation = GreatBlueHoleDiagram;
