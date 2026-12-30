import React from "react";
import { TOKENS } from "../tokens";
import { ART_FONT } from "./shared";

/**
 * STAMP — stempel/tanda editorial (mis. "32 HARI", "BAKU TEMBAK?", "DIPECAT").
 * Jangkar (0,0) = pusat stempel. `pop` 0..1 memunculkan stempel dari 0,6× ke 1×.
 */
export interface StampProps {
  x: number;
  y: number;
  text: string;
  color?: string;
  scale?: number;
  rotate?: number;
  opacity?: number;
  fontSize?: number;
  /** 0..1 animasi muncul (default 1). */
  pop?: number;
  fill?: string;
  strokeWidth?: number;
}

export function Stamp({
  x, y, text, color = TOKENS.color.crimson, scale = 1, rotate = -8, opacity = 1,
  fontSize = 54, pop = 1, fill = "rgba(8,11,15,0.8)", strokeWidth = 8,
}: StampProps) {
  const w = text.length * fontSize * 0.62 + 56;
  const sc = scale * (0.62 + 0.38 * Math.min(1, Math.max(0, pop)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${sc})`} opacity={opacity}>
      <rect x={-w / 2} y={-fontSize * 0.78} width={w} height={fontSize * 1.34} fill={fill} stroke={color} strokeWidth={strokeWidth} />
      <rect x={-w / 2 + fontSize * 0.22} y={-fontSize * 0.56} width={w - fontSize * 0.44} height={fontSize * 0.9} fill="none" stroke={color} strokeWidth={2} opacity={0.65} />
      <text x={0} y={fontSize * 0.34} textAnchor="middle" fill={color} fontFamily={ART_FONT} fontWeight="900" fontSize={fontSize} letterSpacing={3}>
        {text}
      </text>
    </g>
  );
}

export default Stamp;
