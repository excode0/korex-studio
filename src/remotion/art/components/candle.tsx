import React from "react";
import { TOKENS } from "../tokens";

/**
 * CANDLE — lilin penghormatan proporsional (tinggi default 240 unit, bukan pilar).
 * Jangkar (0,0) = dasar lilin. Api membesar dari `lit`, glow lembut di sekitar api.
 */
export interface CandleProps {
  x: number;
  y: number;
  scale?: number;
  height?: number;
  lit?: number;
  flicker?: number;
  opacity?: number;
  bodyColor?: string;
  flameColor?: string;
  shadow?: boolean;
}

export function Candle({
  x, y, scale = 1, height = 240, lit = 1, flicker = 0, opacity = 1,
  bodyColor = TOKENS.color.ivory, flameColor = TOKENS.color.flame, shadow = true,
}: CandleProps) {
  const l = Math.min(1, Math.max(0, lit));
  const fs = Math.max(0.02, l) * (1 + flicker * 0.06);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {shadow && <ellipse cx={0} cy={-3} rx={58} ry={11} fill="#000" opacity={0.5} />}
      {/* bantalan lilin */}
      <rect x={-34} y={-14} width={68} height={14} rx={7} fill={TOKENS.color.line} />
      {/* batang lilin */}
      <rect x={-19} y={-height} width={38} height={height} rx={8} fill={bodyColor} />
      <rect x={-19} y={-height} width={11} height={height} rx={5} fill="#000" opacity={0.13} />
      {/* lelehan lilin di batang */}
      <path d={`M-14 ${-height + 30} q5 26 0 44 q-5 -18 0 -44 Z`} fill={bodyColor} opacity={0.95} />
      <path d={`M9 ${-height + 22} q4 18 0 32 q-4 -14 0 -32 Z`} fill={bodyColor} opacity={0.9} />
      <ellipse cx={0} cy={-height + 3} rx={15} ry={6} fill="#FFF" opacity={0.5} />
      <path d={`M-19 ${-height + 26} Q-6 ${-height + 12} 6 ${-height + 24} Q14 ${-height + 8} 19 ${-height + 20} L19 ${-height} L-19 ${-height} Z`} fill={bodyColor} opacity={0.9} />
      {/* glow api */}
      {l > 0.03 && (
        <circle cx={0} cy={-height - 42} r={38 * fs} fill={flameColor} opacity={0.06 * l} />
      )}
      {/* sumbu + api */}
      <g opacity={0.3 + 0.7 * l} transform={`translate(0 ${-height - 4}) scale(1 ${fs}) rotate(${flicker * 5})`}>
        <path d="M0 -6 L0 6" stroke={TOKENS.color.ink} strokeWidth={4} strokeLinecap="round" />
        <path d="M0 -118 Q42 -30 0 24 Q-42 -30 0 -118 Z" fill={flameColor} />
        <path d="M0 -72 Q19 -24 0 10 Q-19 -24 0 -72 Z" fill={TOKENS.color.flash} />
        <ellipse cx={0} cy={-16} rx={7} ry={12} fill="#FFF6E0" opacity={0.9} />
      </g>
    </g>
  );
}

export default Candle;
