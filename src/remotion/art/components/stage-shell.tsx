import React from "react";
import { TOKENS } from "../tokens";

/**
 * STAGE-SHELL — latar panggung berlapis: dinding bergradasi pita dengan panel
 * vertikal samar, lantai berpapan, garis lantai, dan kolam cahaya lembut.
 * Jangkar (0,0) = kiri-atas kanvas; default 1080×1920.
 */
export interface StageShellProps {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  bg?: string;
  floorY?: number;
  floorColor?: string;
  lineColor?: string;
  width?: number;
  height?: number;
  /** panel dinding vertikal + vignette — matikan untuk latar langit terbuka (full-bleed luar ruang) */
  panel?: boolean;
}

export function StageShell({
  x = 0, y = 0, scale = 1, opacity = 1,
  bg = TOKENS.color.inkStage, floorY = 1560,
  floorColor = TOKENS.color.ink, lineColor = TOKENS.color.line,
  width = 1080, height = 1920, panel = true,
}: StageShellProps) {
  const seams = [120, 300, 480, 660, 840, 1020].filter((sx) => sx < width);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {/* dinding: dasar + gradasi cahaya halus (6 pita tipis, tanpa tepi terlihat) */}
      <rect x={0} y={0} width={width} height={height} fill={bg} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={0} y={i * 22} width={width} height={23} fill="#FFF" opacity={0.055 - i * 0.008} />
      ))}
      {panel && (
        <>
          {/* panel dinding vertikal */}
          {seams.map((sx) => (
            <rect key={sx} x={sx} y={0} width={5} height={floorY} fill={TOKENS.color.lineSoft} opacity={0.28} />
          ))}
          <rect x={0} y={floorY - 250} width={width} height={5} fill={TOKENS.color.lineSoft} opacity={0.4} />
          {/* bayang tepi (vignette pita) */}
          <rect x={0} y={0} width={110} height={floorY} fill="#000" opacity={0.1} />
          <rect x={110} y={0} width={60} height={floorY} fill="#000" opacity={0.045} />
          <rect x={width - 170} y={0} width={60} height={floorY} fill="#000" opacity={0.045} />
          <rect x={width - 110} y={0} width={110} height={floorY} fill="#000" opacity={0.1} />
        </>
      )}
      {/* lantai berpapan */}
      <rect x={0} y={floorY} width={width} height={Math.max(0, height - floorY)} fill={floorColor} />
      {[0.18, 0.38, 0.58, 0.78].map((t) => {
        const ly = floorY + (height - floorY) * t;
        return <rect key={t} x={0} y={ly} width={width} height={3} fill={TOKENS.color.lineSoft} opacity={0.3} />;
      })}
      {seams.map((sx, i) => (
        <line key={sx} x1={sx + (i % 2 ? 26 : -14)} y1={floorY + 4} x2={sx - 30} y2={height}
          stroke={TOKENS.color.lineSoft} strokeWidth={3} opacity={0.3} />
      ))}
      <rect x={0} y={floorY - 8} width={width} height={10} fill={lineColor} />
      {/* kolam cahaya lantai */}
      <ellipse cx={width / 2} cy={floorY + Math.min(150, (height - floorY) * 0.4)} rx={width * 0.38} ry={52} fill="#FFF" opacity={0.035} />
    </g>
  );
}

export default StageShell;
