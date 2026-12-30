import React from "react";
import { TOKENS } from "../tokens";

/**
 * HOUSE-EXTERIOR — rumah dinas malam hari (dipakai ulang untuk adegan luar rumah).
 * Jangkar (0,0) = tanah di tengah rumah; badan rumah ±370 unit kiri-kanan, tinggi 700.
 * Props animasi: doorOpen 0..1, windowGlow 0..1 (kedip jendela), lampFlicker 0..1,
 * entryLights 0..1 (cahaya pintu terbuka), moon (bool).
 */
export interface HouseExteriorProps {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  doorOpen?: number;
  windowGlow?: number;
  lampFlicker?: number;
  entryLights?: number;
  moon?: boolean;
  bodyColor?: string;
  stroke?: string;
}

export function HouseExterior({
  x, y, scale = 1, opacity = 1, doorOpen = 0, windowGlow = 0.7,
  lampFlicker = 1, entryLights = 0, moon = true,
  bodyColor = TOKENS.color.surface, stroke = TOKENS.color.ink,
}: HouseExteriorProps) {
  const C = TOKENS.color;
  const flick = 0.8 + 0.2 * lampFlicker;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {/* bintang di langit atas */}
      {[[-430, -1280], [-240, -1400], [-60, -1300], [180, -1420], [380, -1320], [460, -1180], [-380, -1120]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 ? 3.4 : 4.6} fill={C.ivory} opacity={0.55} />
      ))}
      {moon && (
        <>
          <circle cx={310} cy={-1170} r={84} fill={C.ivory} />
          <circle cx={344} cy={-1194} r={70} fill={C.inkStage} />
          <circle cx={272} cy={-1140} r={9} fill="#CFC6AE" />
          <circle cx={332} cy={-1122} r={6} fill="#CFC6AE" />
        </>
      )}
      {/* badan rumah + tekstur dinding: siding horizontal, fondasi batu, pilar sudut */}
      <rect x={-370} y={-700} width={740} height={700} fill={bodyColor} stroke={stroke} strokeWidth={6} />
      {[-640, -594, -548, -502, -456, -410, -364, -318, -272, -226, -180, -134].map((sy) => (
        <line key={sy} x1={-366} y1={sy} x2={366} y2={sy} stroke={C.ink} strokeWidth={3} opacity={0.16} />
      ))}
      <rect x={-370} y={-72} width={740} height={72} fill="#000" opacity={0.28} />
      {[-300, -180, -60, 60, 180, 300].map((sx) => (
        <line key={sx} x1={sx} y1={-66} x2={sx + 18} y2={-10} stroke={C.line} strokeWidth={4} opacity={0.5} />
      ))}
      <rect x={-370} y={-700} width={28} height={700} fill={C.slateDeep} opacity={0.75} />
      <rect x={342} y={-700} width={28} height={700} fill={C.slateDeep} opacity={0.75} />
      {/* atap */}
      <path d="M-420 -690 L0 -980 L420 -690 L360 -690 L0 -900 L-360 -690 Z" fill={C.panel2} stroke={C.line} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-392} y={-712} width={784} height={22} fill={C.gold} />
      {/* genteng: garis sejajar lereng + cerobong asap */}
      <path d="M-380 -716 L0 -944 L380 -716" fill="none" stroke={C.ink} strokeWidth={4} opacity={0.35} />
      <path d="M-340 -716 L0 -912 L340 -716" fill="none" stroke={C.ink} strokeWidth={4} opacity={0.3} />
      <rect x={198} y={-922} width={54} height={128} fill={C.slateDeep} stroke={stroke} strokeWidth={5} />
      <rect x={188} y={-940} width={74} height={22} rx={5} fill={C.panel2} stroke={stroke} strokeWidth={4} />
      {/* jendela kiri dengan kusen & ambang */}
      <rect x={-290} y={-560} width={140} height={200} fill={C.ink} stroke={C.line} strokeWidth={6} />
      <line x1={-220} y1={-560} x2={-220} y2={-360} stroke={C.line} strokeWidth={5} />
      <line x1={-290} y1={-460} x2={-150} y2={-460} stroke={C.line} strokeWidth={5} />
      <rect x={-302} y={-356} width={164} height={14} rx={4} fill={C.line} />
      {/* jendela tengah menyala dengan gorden */}
      <g opacity={flick}>
        <rect x={-80} y={-600} width={150} height={220} fill={C.gold} stroke={stroke} strokeWidth={6} />
        <path d="M-80 -600 L-52 -600 L-58 -420 L-80 -420 Z" fill={C.crimsonInk} opacity={0.85} />
        <path d="M70 -600 L42 -600 L48 -420 L70 -420 Z" fill={C.crimsonInk} opacity={0.85} />
        <rect x={-80} y={-600} width={150} height={26} fill={C.crimsonInk} opacity={0.9} />
        <rect x={-13} y={-600} width={8} height={220} fill={stroke} />
        <rect x={-80} y={-498} width={150} height={8} fill={stroke} />
      </g>
      <rect x={-92} y={-376} width={174} height={14} rx={4} fill={C.line} />
      <rect x={-80} y={-600} width={150} height={220} fill={C.flash} opacity={0.16 * windowGlow} />
      {/* jendela kanan */}
      <rect x={150} y={-560} width={140} height={200} fill={C.ink} stroke={C.line} strokeWidth={6} />
      <line x1={220} y1={-560} x2={220} y2={-360} stroke={C.line} strokeWidth={5} />
      <line x1={150} y1={-460} x2={290} y2={-460} stroke={C.line} strokeWidth={5} />
      <rect x={138} y={-356} width={164} height={14} rx={4} fill={C.line} />
      {/* teras pintu: atap teras, tiang, lampu */}
      <rect x={-128} y={-334} width={286} height={20} rx={7} fill={C.slateDeep} stroke={stroke} strokeWidth={4} />
      <rect x={-108} y={-314} width={14} height={314} fill={C.panel} stroke={stroke} strokeWidth={3} />
      <rect x={82} y={-314} width={14} height={314} fill={C.panel} stroke={stroke} strokeWidth={3} />
      <circle cx={104} cy={-296} r={22} fill={C.flash} opacity={0.14 + 0.2 * entryLights} />
      <circle cx={104} cy={-296} r={8} fill={C.flash} opacity={0.45 + 0.55 * entryLights} />
      {/* cahaya pintu */}
      {entryLights > 0.01 && (
        <>
          <rect x={-40} y={-290} width={110} height={290} fill={C.gold} opacity={entryLights * 0.95} />
          <path d="M-40 0 L70 0 L190 70 L-100 70 Z" fill={C.gold} opacity={entryLights * 0.35} />
        </>
      )}
      {/* pintu geser */}
      <g transform={`translate(${-86 * doorOpen} 0)`}>
        <rect x={-40} y={-290} width={110} height={290} fill={C.ink} stroke={C.gold} strokeWidth={5} />
        <circle cx={56} cy={-150} r={8} fill={C.gold} />
      </g>
      {/* tangga */}
      <rect x={-110} y={0} width={220} height={26} fill={bodyColor} />
      <rect x={-150} y={26} width={300} height={26} fill={bodyColor} />
      {/* lampu taman */}
      {[-415, 415].map((lx, i) => (
        <g key={lx} opacity={i === 0 ? 0.4 + 0.6 * lampFlicker : 0.4 + 0.6 * Math.max(0, 1 - lampFlicker)}>
          <rect x={lx - 5} y={-260} width={10} height={260} fill={C.ink} />
          <circle cx={lx} cy={-282} r={30} fill={C.gold} />
        </g>
      ))}
      {/* semak berbunga di dasar rumah */}
      <ellipse cx={-330} cy={-18} rx={120} ry={42} fill={C.ink} />
      <ellipse cx={330} cy={-18} rx={120} ry={42} fill={C.ink} />
      <ellipse cx={-300} cy={-44} rx={74} ry={34} fill={C.slateDeep} />
      <ellipse cx={305} cy={-46} rx={78} ry={34} fill={C.slateDeep} />
      {[[-352, -52], [-312, -66], [-272, -50], [-238, -62], [252, -58], [292, -68], [332, -52], [362, -64]].map(([fx, fy], i) => (
        <circle key={i} cx={fx} cy={fy} r={9} fill={[C.crimson, C.gold, C.ivory][i % 3]} opacity={0.9} />
      ))}
      {/* jalan setapak dengan batu pijakan */}
      <path d="M-30 52 L84 52 L210 300 L-150 300 Z" fill={C.panel} opacity={0.9} />
      <path d="M-8 90 L66 90 L150 280 L-100 280 Z" fill={C.slateDeep} opacity={0.6} />
      {[120, 175, 230].map((sy, i) => (
        <ellipse key={sy} cx={28 + i * 12} cy={sy} rx={44 - i * 6} ry={13} fill={C.line} opacity={0.65} />
      ))}
      {/* pagar depan */}
      <path d="M-500 0 L-500 -340 L-440 -340 L-440 0 Z M440 0 L440 -380 L500 -380 L500 0 Z" fill={C.ink} />
      <circle cx={-470} cy={-400} r={110} fill={C.ink} />
      <circle cx={470} cy={-360} r={90} fill={C.ink} />
    </g>
  );
}

export default HouseExterior;
