import React from "react";
import { TOKENS } from "../tokens";
import { spike } from "./shared";

/**
 * PISTOL — properti senjata api bergaya editorial.
 * Jangkar (0,0) = gagang; moncong mengarah ke +x (kanan) sebelum `flip`/`rotate`.
 * Props animasi: recoil 0..1 (hentakan ke belakang), flash 0..1 (kilat moncong).
 */
export interface PistolProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  opacity?: number;
  color?: string;
  fill?: string;
  recoil?: number;
  flash?: number;
}

export function Pistol({
  x, y, scale = 1, rotate = 0, flip = false, opacity = 1,
  color = TOKENS.color.ivory, fill = TOKENS.color.ink, recoil = 0, flash = 0,
}: PistolProps) {
  const tx = -recoil * 16;
  const ty = -recoil * 3;
  const rot = rotate - recoil * 7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
      <g transform={`translate(${tx} ${ty})`}>
        {/* slide + laras */}
        <rect x={-46} y={-22} width={112} height={22} rx={3} fill={fill} stroke={color} strokeWidth={3.5} />
        <rect x={-46} y={-22} width={112} height={8} fill="#FFF" opacity={0.12} />
        {[-38, -28, -18].map((sx) => (
          <line key={sx} x1={sx} y1={-20} x2={sx} y2={-2} stroke={color} strokeWidth={3} opacity={0.7} />
        ))}
        <rect x={60} y={-18} width={12} height={13} fill={fill} stroke={color} strokeWidth={3} />
        <rect x={66} y={-17} width={6} height={11} fill="#000" />
        <rect x={-40} y={-28} width={16} height={6} fill={fill} stroke={color} strokeWidth={2.4} />
        <rect x={38} y={-28} width={12} height={6} fill={fill} stroke={color} strokeWidth={2.4} />
        {/* gagang, pelatuk, pemicu */}
        <path d="M-36 0 L-6 0 L-14 50 L-42 50 Z" fill={fill} stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M-32 8 L-12 8 L-17 42 L-35 42 Z" fill="#FFF" opacity={0.08} />
        <circle cx={-24} cy={16} r={4} fill={TOKENS.color.crimson} />
        <path d="M-6 2 Q16 8 11 27" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
        <path d="M-2 8 Q6 16 2 24" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
        <rect x={-30} y={20} width={14} height={8} fill={color} opacity={0.45} />
        {/* kilat moncong */}
        {flash > 0.02 && (
          <g transform={`translate(78 -12) scale(${0.5 + flash * 0.9})`} opacity={Math.min(1, flash)}>
            <path d="M0 -46 L12 -14 L42 -18 L20 2 L34 34 L6 18 L-8 46 L-14 16 L-42 22 L-20 0 L-36 -24 L-10 -14 Z" fill={TOKENS.color.flash} stroke={TOKENS.color.ink} strokeWidth={4} />
            <circle r={9} fill={TOKENS.color.white} />
          </g>
        )}
      </g>
    </g>
  );
}

/** Kilat moncong mandiri (bila pistol tidak dipakai). `flash` = intensitas 0..1. */
export function MuzzleFlash({
  x, y, scale = 1, opacity = 0, color = TOKENS.color.flash,
}: { x: number; y: number; scale?: number; opacity?: number; color?: string }) {
  if (opacity <= 0.02) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={Math.min(1, opacity)}>
      <path d="M0 -110 L26 -34 L96 -40 L40 6 L78 62 L8 40 L-6 108 L-30 36 L-96 52 L-44 2 L-80 -52 L-14 -30 Z" fill={color} stroke={TOKENS.color.ink} strokeWidth={7} />
      <circle r={18} fill={TOKENS.color.white} />
    </g>
  );
}

/** Pembantu: kilat periodik dari frame untuk kamera/tembakan. */
export const muzzlePulse = (f: number, speed = 0.3, phase = 0) => spike(f, speed, phase);

export default Pistol;
