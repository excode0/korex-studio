import React from "react";
import { TOKENS } from "../tokens";

/**
 * GAVEL — palu hakim. Jangkar (0,0) = ujung bawah gagang; kepala palu di atas (−y).
 * `rotate` mengatur ayunan; `impact` 0..1 menampilkan hentakan/denyut di titik pukul.
 */
export interface GavelProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  color?: string;
  accent?: string;
  impact?: number;
}

export function Gavel({
  x, y, scale = 1, rotate = 0, opacity = 1,
  color = TOKENS.color.ivory, accent = TOKENS.color.gold, impact = 0,
}: GavelProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <rect x={-13} y={-210} width={26} height={210} rx={4} fill={color} />
      <rect x={1} y={-210} width={12} height={210} fill="#000" opacity={0.18} />
      <rect x={-16} y={-214} width={32} height={18} rx={6} fill={accent} opacity={0.85} />
      <rect x={-13} y={-60} width={26} height={10} fill={accent} opacity={0.6} />
      <rect x={-88} y={-266} width={176} height={58} rx={8} fill={color} stroke={TOKENS.color.ink} strokeWidth={5} />
      <rect x={-88} y={-266} width={20} height={58} rx={6} fill={accent} />
      <rect x={68} y={-266} width={20} height={58} rx={6} fill={accent} />
      <line x1={-44} y1={-262} x2={-44} y2={-212} stroke="#000" strokeWidth={4} opacity={0.22} />
      <line x1={44} y1={-262} x2={44} y2={-212} stroke="#000" strokeWidth={4} opacity={0.22} />
      <rect x={-88} y={-266} width={176} height={14} fill="#FFF" opacity={0.18} />
      {impact > 0.02 && (
        <g transform="translate(0 -286)" opacity={Math.min(1, impact)}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 16} -4 L${d * 34} -18 M${d * 24} 10 L${d * 46} 8`} stroke={accent} strokeWidth={5} strokeLinecap="round" />
          ))}
        </g>
      )}
    </g>
  );
}

/**
 * Helper ayunan palu: 0 saat diam, naik lalu turun menghantam pada titik c.
 * Mengembalikan derajat rotasi untuk prop `rotate` Gavel.
 */
export function gavelSwing(p: number, c: number, span = 0.16, amp = 34): number {
  const t = (p - c) / span;
  if (t <= 0 || t >= 1) return 0;
  return t < 0.45 ? -amp * (t / 0.45) : -amp * (1 - (t - 0.45) / 0.55);
}

export default Gavel;
