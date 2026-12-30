import React from "react";
import { TOKENS } from "../tokens";
import { ART_FONT } from "./shared";

/**
 * EXHIBIT-CARD — kartu barang bukti / exhibit di papan penyelidik.
 * Jangkar (0,0) = tengah kartu. `appear` 0..1 memunculkan kartu (skala 0,7→1).
 */
export interface ExhibitCardProps {
  x: number;
  y: number;
  title: string;
  value: string;
  scale?: number;
  rotate?: number;
  opacity?: number;
  appear?: number;
  accent?: string;
  fill?: string;
  stroke?: string;
  width?: number;
  height?: number;
  /** tanda X merah pada kartu (mis. bukti "rusak"). */
  struck?: boolean;
  marker?: boolean;
}

export function ExhibitCard({
  x, y, title, value, scale = 1, rotate = 0, opacity = 1, appear = 1,
  accent = TOKENS.color.crimson, fill = TOKENS.color.ivory, stroke = TOKENS.color.ink,
  width = 340, height = 460, struck = false, marker = true,
}: ExhibitCardProps) {
  if (appear <= 0.01) return null;
  const sc = scale * (0.7 + 0.3 * appear);
  const C = TOKENS.color;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${sc})`} opacity={opacity * appear}>
      <rect x={-width / 2 + 12} y={-height / 2 + 16} width={width} height={height} rx={4} fill="#000" opacity={0.35} />
      <rect x={-width / 2} y={-height / 2} width={width} height={height} fill={fill} stroke={stroke} strokeWidth={7} />
      <rect x={-width / 2 + 14} y={-height / 2 + 14} width={width - 28} height={height - 28} fill="none" stroke={stroke} strokeWidth={2} opacity={0.25} />
      {/* selotip kecil di sudut atas */}
      <rect x={-width / 2 + 2} y={-height / 2 - 8} width={62} height={19} rx={3} fill={C.gold} opacity={0.7} transform={`rotate(-36 ${-width / 2 + 22} ${-height / 2 + 4})`} />
      <rect x={width / 2 - 64} y={-height / 2 - 8} width={62} height={19} rx={3} fill={C.gold} opacity={0.7} transform={`rotate(36 ${width / 2 - 22} ${-height / 2 + 4})`} />
      <rect x={-width / 2} y={-height / 2} width={width} height={66} fill={accent} />
      <text x={0} y={-height / 2 + 46} textAnchor="middle" fill={C.white} fontSize={30} fontWeight="900" fontFamily={ART_FONT} letterSpacing={1}>{title}</text>
      <text x={0} y={36} textAnchor="middle" fill={stroke} fontSize={50} fontWeight="900" fontFamily={ART_FONT}>{value}</text>
      <rect x={-width / 2 + 60} y={-84} width={width - 120} height={16} fill={stroke} opacity={0.55} />
      <rect x={-width / 2 + 90} y={-50} width={width - 180} height={16} fill={stroke} opacity={0.35} />
      <rect x={-width / 2 + 60} y={-16} width={width - 150} height={13} fill={stroke} opacity={0.22} />
      <path d={`M${width / 2 - 6} ${height / 2 - 44} L${width / 2 - 44} ${height / 2 - 6} L${width / 2 - 6} ${height / 2 - 6} Z`} fill={stroke} opacity={0.14} />
      {marker && <circle cx={width / 2 - 42} cy={-height / 2 + 104} r={24} fill={C.gold} stroke={stroke} strokeWidth={5} />}
      {struck && (
        <g stroke={accent} strokeWidth={14} strokeLinecap="round" opacity={0.95}>
          <line x1={-90} y1={-90} x2={90} y2={90} />
          <line x1={90} y1={-90} x2={-90} y2={90} />
        </g>
      )}
    </g>
  );
}

export default ExhibitCard;
