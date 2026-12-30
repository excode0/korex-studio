import React from "react";
import { TOKENS } from "../tokens";
import { ART_FONT } from "./shared";

/**
 * SPEECH-BUBBLE — balon ucapan/perintah dengan ekor yang bisa diarahkan.
 * Jangkar (0,0) = tengah balon. `scale` & `opacity` dianimasikan adegan induk.
 */
export type BubbleTail = "left" | "right" | "down" | "none";

export interface SpeechBubbleProps {
  x: number;
  y: number;
  text: string;
  subtext?: string;
  width?: number;
  height?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  tail?: BubbleTail;
  fill?: string;
  color?: string;
  textColor?: string;
  subColor?: string;
  fontSize?: number;
  subSize?: number;
  radius?: number;
}

export function SpeechBubble({
  x, y, text, subtext, width = 420, height = 128, scale = 1, rotate = 0, opacity = 1,
  tail = "down", fill = TOKENS.color.ivory, color = TOKENS.color.ink,
  textColor = TOKENS.color.ink, subColor = TOKENS.color.crimson,
  fontSize = 46, subSize = 36, radius = 18,
}: SpeechBubbleProps) {
  const x0 = -width / 2;
  const y0 = -height / 2;
  const tailPath = tail === "left"
    ? `M${x0 + 6} -14 L${x0 - 54} 4 L${x0 + 6} 24 Z`
    : tail === "right"
      ? `M${-x0 - 6} -14 L${-x0 + 54} 4 L${-x0 - 6} 24 Z`
      : tail === "down"
        ? `M-24 ${height / 2 - 6} L0 ${height / 2 + 52} L28 ${height / 2 - 6} Z`
        : "";
  const two = Boolean(subtext);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${Math.max(0.01, scale)})`} opacity={opacity}>
      <rect x={x0 + 10} y={y0 + 14} width={width} height={height} rx={radius} fill="#000" opacity={0.35} />
      {tailPath && <path d={tailPath} fill={fill} stroke={color} strokeWidth={5} strokeLinejoin="round" />}
      <rect x={x0} y={y0} width={width} height={height} rx={radius} fill={fill} stroke={color} strokeWidth={5} />
      {tailPath && <rect x={-20} y={height / 2 - 10} width={40} height={12} fill={fill} />}
      {two ? (
        <>
          <text x={0} y={-8} textAnchor="middle" fill={textColor} fontFamily={ART_FONT} fontWeight="900" fontSize={fontSize}>{text}</text>
          <text x={0} y={-8 + subSize + 8} textAnchor="middle" fill={subColor} fontFamily={ART_FONT} fontWeight="900" fontSize={subSize}>{subtext}</text>
        </>
      ) : (
        <text x={0} y={fontSize * 0.34} textAnchor="middle" fill={textColor} fontFamily={ART_FONT} fontWeight="900" fontSize={fontSize}>{text}</text>
      )}
    </g>
  );
}

export default SpeechBubble;
