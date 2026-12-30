import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/baikal-winter.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PHOTO = assetUrl(photo1);

function LakeShape({ fill, stroke, opacity }: { fill: string; stroke: string; opacity: number }) {
  return (
    <path d="M188 92 C320 66 486 84 586 144 C622 196 560 256 412 276 C268 294 150 250 162 196 C170 166 128 138 188 92 Z"
      fill={fill} stroke={stroke} strokeWidth="3" opacity={opacity} />
  );
}

/** Diagram KOREX Danau Baikal — kartu hangat, peta danau, angka pembanding konkret. */
export function DanauBaikalDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 54], [0.25, 1], clamp);
  const spread = 26 * p;

  switch (chapter.id) {
    case "prolog":
      return (
        <Shell title="DANAU BAIKAL" note="SIBERIA · RUSIA" dir={dir} w={w} h={h} at={at}>
          {[0, 1, 2].map((i) => (
            <LakeShape key={i} fill="none" stroke={a2} opacity={(0.34 - i * 0.09) * p2 * (1 + i * 0.6)} />
          ))}
          <LakeShape fill="#0F2E42" stroke={a} opacity={0.92 * p2} />
          <text x="368" y="180" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="42" fill={iv} opacity={p2}>1.642 M</text>
          <text x="368" y="208" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>DANAU AIR TAWAR TERDALAM</text>
          <circle cx="360" cy="178" r={64 + 8 * Math.sin(frame * 0.1)} fill="none" stroke={a} strokeOpacity="0.3" strokeWidth="2" />
        </Shell>
      );

    case "bab-1":
      return (
        <Shell title="5× MENARA EIFFEL" note="1.642 METER" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.34 * p2} />
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.44} />
          <line x1="92" y1="86" x2="92" y2="322" stroke={a} strokeWidth="4" />
          <line x1="78" y1="86" x2="106" y2="86" stroke={a} strokeWidth="4" />
          <line x1="78" y1="322" x2="106" y2="322" stroke={a} strokeWidth="4" />
          <text x="116" y="196" fontFamily={FONT.display} fontWeight="800" fontSize="48" fill={a2} opacity={p2}>1.642</text>
          <text x="118" y="224" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>METER · MAKSIMUM</text>
          {[0, 1, 2, 3, 4].map((i) => {
            const on = interpolate(t, [18 + i * 8, 34 + i * 8], [0, 1], clamp);
            const baseY = 318 - i * 44;
            return (
              <g key={i} opacity={on}>
                <path d={`M ${420 + i * 12} ${baseY} L ${442 + i * 12} ${baseY - 38} L ${464 + i * 12} ${baseY}`} fill="none" stroke={i === 4 ? a : iv} strokeWidth="2.6" />
                <line x1={434 + i * 12} y1={baseY - 22} x2={450 + i * 12} y2={baseY - 22} stroke={i === 4 ? a : iv} strokeWidth="1.6" />
              </g>
            );
          })}
          <text x="492" y="106" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>≈ 5× MENARA EIFFEL</text>
        </Shell>
      );

    case "bab-2":
      return (
        <Shell title="RETAKAN RAKSASA" note="PULUHAN JUTA TAHUN" dir={dir} w={w} h={h} at={at}>
          <polygon points={`64,306 ${322 - spread},306 ${300 - spread},152 ${108},152`} fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <polygon points={`${398 + spread},306 656,306 612,152 ${420 + spread},152`} fill={dir.panel} stroke={a2} strokeWidth="2" opacity={p2} />
          <path d={`M${336 - spread} 306 L${352 - spread} 196 L${344} 306 Z`} fill={dir.inkDeep} stroke={a2} strokeWidth="2" opacity={p2} />
          <path d={`M${384 + spread} 306 L${368 + spread} 196 L${376} 306 Z`} fill={dir.inkDeep} stroke={a2} strokeWidth="2" opacity={p2} />
          <rect x={344} y="206" width="32" height="100" fill="#0F2E42" opacity={0.9 * p2} />
          <line x1={196 - spread} y1="170" x2={292 - spread} y2="170" stroke={a} strokeWidth="4" />
          <polygon points={`${286 - spread},170 ${306 - spread},162 ${306 - spread},178`} fill={a} />
          <line x1={430 + spread} y1="170" x2={524 + spread} y2="170" stroke={a} strokeWidth="4" />
          <polygon points={`${428 + spread},170 ${408 + spread},162 ${408 + spread},178`} fill={a} />
          <text x="360" y="110" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>KERAK BUMI TERBELAH</text>
          <text x="360" y="136" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2} opacity={p2}>MELEBAR BEBERAPA SENTIMETER PER TAHUN</text>
          <text x="360" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>BUKAN LETUSAN · BUKAN GLETSER</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="PENGHUNI ASLI" note="±1.700 SPESIES · 2/3 ENDEMIK" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <ellipse cx="196" cy="206" rx="96" ry="38" fill={dir.panel} stroke={a2} strokeWidth="3" />
            <circle cx="262" cy="184" r="27" fill={dir.panel} stroke={a2} strokeWidth="3" />
            <circle cx="276" cy="178" r="4.5" fill={iv} />
            <path d="M112 212 Q92 196 78 208 M286 190 L324 172 L312 210" fill="none" stroke={a2} strokeWidth="4" strokeLinecap="round" />
            <circle cx="152" cy="196" r="3.5" fill={iv} />
          </g>
          <text x="196" y="282" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="24" fill={iv}>NERPA</text>
          <text x="196" y="306" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>ANJING LAUT AIR TAWAR</text>
          <text x="484" y="164" fontFamily={FONT.display} fontWeight="800" fontSize="56" fill={a2}>2/3</text>
          <text x="486" y="194" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={iv}>HANYA ADA DI BAIKAL</text>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={420 + i * 34} cy={240 - (i % 2) * 14} r="7" fill={i < 4 ? a : a2} opacity={interpolate(t, [24 + i * 5, 38 + i * 5], [0, 1], clamp)} />
          ))}
          <text x="486" y="286" fontFamily={FONT.mono} fontSize="11" fill={mt}>DARI ±1.700 SPESIES TERDATA</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="ES SATU METER" note="MUSIM DINGIN" dir={dir} w={w} h={h} at={at}>
          <rect x="36" y="116" width="648" height="112" rx="8" fill="#DCE6EC" opacity={0.9 * p2} />
          <rect x="36" y="228" width="648" height="84" fill="#0F2E42" opacity={0.92 * p2} />
          <path d={`M110 172 L${240 + spread * 2} 172 L${292 + spread * 2} 152 L${430 + spread * 2} 176 L560 160`} fill="none" stroke="#123043" strokeWidth="4" opacity={p2} />
          <path d={`M${250 + spread} 172 L${306 + spread * 2} ${214 + spread * 0.4} M${430 + spread * 2} 176 L${488 + spread * 2} ${218 + spread * 0.4}`} fill="none" stroke="#123043" strokeWidth="3" opacity={0.8 * p2} />
          <text x="360" y="268" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="19" fill={iv} opacity={p2}>ES ±1 METER DI ATAS AIR</text>
          <text x="360" y="296" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2} opacity={p2}>RETAKAN BERDENYUT MENGIKUTI TEKANAN AIR</text>
          <text x="360" y="338" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={mt} opacity={p2}>TERLIHAT DIAM · SEBENARNYA BERGERAK</text>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="±20% AIR TAWAR DUNIA" note="DANAU BAIKAL" dir={dir} w={w} h={h} at={at}>
          <LakeShape fill="#0F2E42" stroke={a} opacity={0.92 * p2} />
          <text x="368" y="176" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="48" fill={a2} opacity={p2}>±20%</text>
          <text x="368" y="204" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={iv} opacity={p2}>AIR TAWAR PERMUKAAN BUMI</text>
          <g opacity={p2}>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={56 + i * 38} y={292} width="28" height="28" rx="5" fill={i === 0 ? a : dir.panel} stroke={a} strokeWidth="1.5" />
            ))}
            <text x="58" y="286" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>1 DARI 5 BAGIAN</text>
            <text x="660" y="300" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>RETAKAN AKTIF TERTUA YANG TERENDAM</text>
          </g>
        </Shell>
      );

    default:
      return (
        <Shell title="BEKU → PECAH → HIDUP" note="SETIAP MUSIM" dir={dir} w={w} h={h} at={at}>
          {[
            { x: 140, t: "BEKU", s: "PERMUKAAN MEMBEKU TOTAL", on: p },
            { x: 360, t: "PECAH", s: "RETAKAN MEMBUKA DI MUSIM SEMI", on: p2 },
            { x: 580, t: "HIDUP", s: "EKOSISTEM BERJALAN TERUS", on: interpolate(t, [36, 66], [0, 1], clamp) },
          ].map((s, i) => (
            <g key={s.t} opacity={s.on}>
              <circle cx={s.x} cy="188" r="50" fill={dir.panel} stroke={i === 1 ? a2 : a} strokeWidth="3" />
              <text x={s.x} y="196" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="19" fill={iv}>{s.t}</text>
              <text x={s.x} y="266" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={mt}>{s.s}</text>
            </g>
          ))}
          <line x1="200" y1="188" x2="300" y2="188" stroke={a2} strokeWidth="2.5" strokeDasharray="7 6" />
          <line x1="420" y1="188" x2="520" y2="188" stroke={a2} strokeWidth="2.5" strokeDasharray="7 6" />
          <text x="360" y="326" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2}>PULUHAN JUTA TAHUN · MASIH BERDENYUT</text>
        </Shell>
      );
  }
}

export const SvgAnimation = DanauBaikalDiagram;
