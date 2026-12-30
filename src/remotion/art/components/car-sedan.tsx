import React from "react";
import { TOKENS } from "../tokens";

/**
 * CAR-SEDAN — sedan malam proporsional: bodi melengkung dua warna, kabin kaca
 * dengan siluet penumpang, roda berpelek, lampu depan menyala + sorotan.
 * Jangkar (0,0) = titik tanah di tengah mobil; badan membentang ±242 unit,
 * tinggi ±156 unit. Arah hadap +x (kanan) sebelum `flip`.
 */
export interface CarSedanProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  opacity?: number;
  color?: string;
  fill?: string;
  glass?: string;
  wheelAngle?: number;
  headlight?: number;
  shadow?: boolean;
}

export function CarSedan({
  x,
  y,
  scale = 1,
  rotate = 0,
  flip = false,
  opacity = 1,
  color = TOKENS.color.ivory,
  fill = TOKENS.color.surface,
  glass = TOKENS.color.glass,
  wheelAngle = 0,
  headlight = 1,
  shadow = true,
}: CarSedanProps) {
  const C = TOKENS.color;
  const body =
    "M-240 -30 L-234 -74 Q-232 -90 -214 -95 L-128 -103 Q-96 -146 -38 -154 L58 -154 Q112 -148 142 -106 L198 -92 Q228 -84 238 -58 L240 -30 Q240 -14 224 -12 L-224 -12 Q-240 -14 -240 -30 Z";
  const cabin = "M-102 -100 Q-78 -140 -34 -146 L52 -146 Q96 -140 124 -102 L128 -88 L-106 -88 Z";

  const wheel = (wx: number) => (
    <g key={wx} transform={`translate(${wx} -30)`}>
      <circle r={44} fill="#07090D" />
      <g transform={`rotate(${wheelAngle})`}>
        <circle r={38} fill="#0B0E13" stroke="#000" strokeWidth={3} />
        <circle r={22} fill={C.slateDeep} stroke={C.slate} strokeWidth={4} />
        {[0, 72, 144, 216, 288].map((a) => (
          <line key={a} x1={0} y1={-6} x2={0} y2={-19} stroke={C.slate} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
        ))}
        <circle r={7} fill={C.ink} stroke={C.slate} strokeWidth={2} />
      </g>
      <path d="M-30 -18 A 36 36 0 0 1 -12 -34" fill="none" stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.22} />
    </g>
  );

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {shadow && <ellipse cx={0} cy={-2} rx={252} ry={15} fill="#000" opacity={0.5} />}
      {/* sorotan lampu depan ke jalan */}
      {headlight > 0.02 && (
        <>
          <path d="M238 -58 L472 -24 L472 24 L238 -36 Z" fill={C.flash} opacity={0.15 * headlight} />
          <ellipse cx={320} cy={-2} rx={130} ry={10} fill={C.flash} opacity={0.1 * headlight} />
        </>
      )}

      {/* bodi utama */}
      <path d={body} fill={fill} stroke={color} strokeWidth={4} strokeLinejoin="round" />
      {/* bayang bawah bodi + strip krom */}
      <path d="M-238 -36 L238 -36 L236 -13 L-236 -13 Z" fill="#000" opacity={0.22} />
      <path d="M-222 -54 L228 -54" stroke={C.slate} strokeWidth={5} opacity={0.75} strokeLinecap="round" />
      <path d="M-214 -95 L-128 -103 Q-96 -146 -38 -154 L58 -154 Q112 -148 142 -106 L198 -92" fill="none" stroke="#FFF" strokeWidth={3} opacity={0.14} strokeLinecap="round" />

      {/* lengkung roda */}
      <circle cx={-142} cy={-30} r={45} fill="#07090D" />
      <circle cx={140} cy={-30} r={45} fill="#07090D" />

      {/* penumpang di balik kaca */}
      <g fill={C.inkStage} opacity={0.88}>
        <circle cx={66} cy={-122} r={16} />
        <path d="M40 -88 Q66 -110 92 -88 Z" />
        <circle cx={-28} cy={-120} r={15} />
        <path d="M-54 -88 Q-28 -108 -2 -88 Z" />
      </g>
      {/* kabin kaca */}
      <path d={cabin} fill={glass} opacity={0.72} stroke={color} strokeWidth={3} strokeLinejoin="round" />
      <rect x={36} y={-146} width={11} height={58} fill={fill} />
      <path d="M8 -144 L34 -144 L0 -90 L-26 -90 Z" fill="#FFF" opacity={0.16} />
      <path d="M84 -144 L100 -144 L126 -96 L112 -96 Z" fill="#FFF" opacity={0.1} />

      {/* spion */}
      <line x1={124} y1={-100} x2={140} y2={-110} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <rect x={136} y={-118} width={22} height={13} rx={6} fill={fill} stroke={color} strokeWidth={3} />

      {/* pintu, gagang, detail samping */}
      <path d="M-38 -88 L-38 -18 M86 -88 L86 -18" stroke="#000" strokeWidth={3} opacity={0.45} />
      <rect x={-22} y={-72} width={24} height={7} rx={3.5} fill={C.slate} />
      <rect x={98} y={-72} width={24} height={7} rx={3.5} fill={C.slate} />
      <path d="M-150 -88 L-150 -20" stroke="#000" strokeWidth={3} opacity={0.3} />

      {/* muka & belakang */}
      <rect x={224} y={-64} width={16} height={24} rx={5} fill={C.ink} />
      {headlight > 0.02 && <circle cx={234} cy={-56} r={17} fill={C.flash} opacity={0.3 * headlight} />}
      <ellipse cx={232} cy={-56} rx={11} ry={8} fill={C.flash} opacity={headlight} />
      <rect x={-244} y={-68} width={13} height={22} rx={6} fill={C.crimson} />
      <circle cx={-238} cy={-57} r={12} fill={C.crimson} opacity={0.25} />
      <rect x={-240} y={-42} width={20} height={13} rx={3} fill={C.ivory} opacity={0.85} />
      <path d="M226 -24 Q246 -18 242 -6" fill="none" stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
      <path d="M-226 -24 Q-246 -18 -242 -6" fill="none" stroke={C.slate} strokeWidth={6} strokeLinecap="round" />

      {wheel(-142)}
      {wheel(140)}
    </g>
  );
}

export default CarSedan;
