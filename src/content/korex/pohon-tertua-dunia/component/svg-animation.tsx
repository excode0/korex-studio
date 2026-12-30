import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { KODiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bristlecone-forest.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PHOTO = assetUrl(photo1);

function Rings({ cx, cy, r, p, stroke, accent }: { cx: number; cy: number; r: number; p: number; stroke: string; accent: string }) {
  return (
    <g fill="none">
      {[1, 0.8, 0.61, 0.43, 0.26, 0.12].map((s, i) => (
        <path key={i} d={`M ${cx - r * s * p} ${cy} a ${r * s * p} ${r * s * p} 0 1 0 ${r * s * p * 2} 0 a ${r * s * p} ${r * s * p} 0 1 0 ${-r * s * p * 2} 0`}
          stroke={i === 2 ? accent : stroke} strokeWidth={i === 2 ? 3.5 : 2} opacity={0.95 - i * 0.11} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.045} fill={accent} />
    </g>
  );
}

/** Diagram KOREX Methuselah — cincin pohon, garis waktu, angka besar, halftone hangat. */
export function PohonTertuaDuniaDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 56], [0.25, 1], clamp);
  const mark = interpolate(t, [26, 70], [0, 1], clamp);

  switch (chapter.id) {
    case "prolog":
      return (
        <Shell title="POHON TERTUA" note="METHUSELAH · ±2831 SM" dir={dir} w={w} h={h} at={at}>
          <Rings cx={220} cy={202} r={118} p={p2} stroke={a2} accent={a} />
          <text x={400} y={168} fontFamily={FONT.display} fontWeight="800" fontSize="66" fill={a2}>4.800+</text>
          <text x={404} y={200} fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={iv}>TAHUN HIDUP</text>
          <rect x="400" y="222" width="238" height="48" rx="12" fill="none" stroke={a} strokeWidth="2" opacity={p2} />
          <text x="416" y="252" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a}>SEBELUM PIRAMIDA MESIR</text>
        </Shell>
      );

    case "bab-1":
      return (
        <Shell title="SEBELUM PIRAMIDA" note="±2831 SM → KINI" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.3 * p2} />
          <rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.45} />
          <line x1="56" y1="220" x2="664" y2="220" stroke={iv} strokeWidth="3" opacity={p2} />
          <circle cx={56 + 560 * p2} cy="220" r="10" fill={a} />
          <g opacity={p2}>
            <polygon points="150,220 178,128 206,220" fill={dir.panel} stroke={a} strokeWidth="3" />
            <polygon points="166,168 178,128 190,168" fill={a2} opacity="0.5" />
            <text x="178" y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>MULAI TUMBUH</text>
            <text x="178" y="270" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="20" fill={a2}>±2831 SM</text>
          </g>
          <g opacity={p2}>
            <polygon points="474,220 512,152 550,220" fill={dir.panel} stroke={mt} strokeWidth="2.5" />
            <polygon points="540,220 566,176 592,220" fill={dir.panel} stroke={mt} strokeWidth="2" />
            <text x="512" y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PIRAMIDA AGUNG ±2560 SM</text>
          </g>
          <text x="360" y="116" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="24" fill={iv} opacity={p2}>SEBELUM PIRAMIDA, POHON INI SUDAH ADA</text>
        </Shell>
      );

    case "bab-2":
      return (
        <Shell title="BACA CINCINNYA" note="1 CINCIN = 1 TAHUN" dir={dir} w={w} h={h} at={at}>
          <Rings cx={204} cy={204} r={112} p={p2} stroke={a2} accent={a} />
          <line x1="204" y1="204" x2={204 + 112 * p2} y2="204" stroke={dg} strokeWidth="4" />
          <rect x={310} y="190" width="22" height="30" rx="4" fill={dg} opacity={p2} />
          <line x1="332" y1="205" x2="392" y2="205" stroke={dg} strokeWidth="2.5" strokeDasharray="5 5" />
          <text x="412" y="160" fontFamily={FONT.display} fontWeight="800" fontSize="28" fill={iv}>INTI KAYU</text>
          <text x="412" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a2}>SEBESAR SEDOTAN</text>
          <text x="412" y="216" fontFamily={FONT.mono} fontSize="12" fill={mt}>DIAMBIL TANPA MENEBANG</text>
          <rect x="410" y="236" width="238" height="42" rx="10" fill="none" stroke={a} strokeWidth="2" opacity={p2} />
          <text x="426" y="263" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a}>POHON TETAP HIDUP</text>
          <text x="360" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>SATU LINGKARAN = SATU TAHUN PERTUMBUHAN</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="HIDUP DI BATAS" note="TANAH MISKIN · ANGIN KENCANG" dir={dir} w={w} h={h} at={at}>
          <polygon points="30,302 196,138 320,302" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <polygon points="220,302 430,112 650,302" fill={dir.panel} stroke={a2} strokeWidth="2" opacity={p2} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M50 ${156 + i * 26} Q190 ${126 + i * 26} 360 ${148 + i * 26} T670 ${122 + i * 26}`} fill="none" stroke={a2} strokeWidth={2.4 - i * 0.3} strokeDasharray="14 10" strokeDashoffset={-(frame * 1.5)} opacity={(0.7 - i * 0.16) * p2} />
          ))}
          <path d="M138 302 L146 232 L128 212 M146 244 L176 222 M146 258 L118 242" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" opacity={p2} />
          <text x="138" y="330" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={iv} opacity={p2}>TUMBUH SANGAT LAMBAT</text>
          {[
            { x: 560, y: 124, l: "KAYU PADAT" },
            { x: 560, y: 156, l: "TAHAN BUSUK" },
            { x: 560, y: 188, l: "AWET RIBUAN TAHUN" },
          ].map((s, i) => (
            <g key={s.l} opacity={interpolate(t, [24 + i * 10, 40 + i * 10], [0, 1], clamp)}>
              <rect x={s.x - 86} y={s.y - 22} width="172" height="28" rx="9" fill={dir.inkDeep} stroke={a} strokeWidth="1.5" />
              <text x={s.x} y={s.y - 4} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>{s.l}</text>
            </g>
          ))}
          <text x="360" y="338" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={mt}>TEKANAN LINGKUNGAN MEMBUAT KAYUNYA LEBIH KUAT</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="LOKASI RAHASIA" note="DIJAGA SEJAK 1964" dir={dir} w={w} h={h} at={at}>
          <circle cx="238" cy="196" r="86" fill="none" stroke={a} strokeWidth="3" strokeDasharray="9 7" opacity={p2} />
          <circle cx="238" cy="196" r="62" fill={dir.panel} stroke={a2} strokeWidth="2" opacity={p2} />
          <text x="238" y="220" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="64" fill={a}>?</text>
          <text x="238" y="316" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>KOORDINAT TIDAK DIPUBLIKASIKAN</text>
          <g opacity={p2}>
            <rect x="448" y="128" width="212" height="150" rx="10" fill={dir.panel} stroke={mt} strokeWidth="2" />
            <text x="554" y="154" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt}>PROMETHEUS · 1964</text>
            <path d="M486 246 L508 196 L530 246 Z" fill="none" stroke={mt} strokeWidth="2.5" />
            <line x1="470" y1="252" x2="638" y2="176" stroke={dg} strokeWidth="4" />
            <text x="554" y="294" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={dg}>DITEBANG UNTUK PENELITIAN</text>
          </g>
          <rect x="450" y="76" width="208" height="36" rx="10" fill={dir.inkDeep} stroke={a} strokeWidth="1.5" opacity={p2} />
          <text x="554" y="99" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2} opacity={p2}>ALASAN: CEGAH VANDALISME</text>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="NON-KLONAL TERTUA" note="TERVERIFIKASI" dir={dir} w={w} h={h} at={at}>
          <Rings cx={214} cy={200} r={110} p={p2} stroke={a2} accent={a} />
          <text x="400" y="156" fontFamily={FONT.display} fontWeight="800" fontSize="30" fill={mt}>BUKAN TERBESAR</text>
          <text x="400" y="204" fontFamily={FONT.display} fontWeight="800" fontSize="44" fill={a}>TAPI TERTUA</text>
          <rect x="400" y="232" width="262" height="48" rx="12" fill="none" stroke={a2} strokeWidth="2" opacity={p2} />
          <text x="416" y="262" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>SATU ORGANISME · STILL ALIVE</text>
        </Shell>
      );

    default:
      return (
        <Shell title="ARSIP IKLIM" note="±2831 SM – KINI" dir={dir} w={w} h={h} at={at}>
          {Array.from({ length: 22 }).map((_, i) => {
            const hh = 34 + 44 * Math.abs(Math.sin(i * 0.9)) + 18 * Math.abs(Math.cos(i * 0.37));
            const on = interpolate(t, [i * 2, i * 2 + 14], [0.1, 1], clamp);
            return <rect key={i} x={56 + i * 28} y={276 - hh} width="18" height={hh} rx="3" fill={i % 5 === 2 ? a : a2} opacity={on * 0.9} />;
          })}
          <line x1="50" y1="280" x2="670" y2="280" stroke={iv} strokeOpacity="0.4" strokeWidth="2" />
          <text x="58" y="106" fontFamily={FONT.display} fontWeight="800" fontSize="25" fill={iv}>SETIAP CINCIN MENYIMPAN IKLIM</text>
          <text x="58" y="134" fontFamily={FONT.mono} fontSize="12" fill={a2}>PANAS · DINGIN · KERING · BASAH</text>
          <text x="58" y="318" fontFamily={FONT.mono} fontSize="11" fill={mt}>TAHUN DEMI TAHUN · SELAMA LOKASI DIJAGA</text>
        </Shell>
      );
  }
}

export const SvgAnimation = PohonTertuaDuniaDiagram;
