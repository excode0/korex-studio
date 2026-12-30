import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, note, dir, w, h, at = 16, children }: { title: string; note: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 26], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <rect x="1" y="1" width="638" height="4" fill={dir.accent} opacity={p * 0.85} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted} opacity={p}>{note}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const stars: Array<[number, number]> = [[46, 74], [84, 108], [116, 64], [152, 120], [318, 58], [356, 86], [392, 62], [430, 100], [470, 74], [528, 94], [548, 122], [588, 80], [606, 146], [274, 102]];

export function DbCooperDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted, pn = dir.panel;
  const routeP = interpolate(frame, [at + 6, at + 78], [0, 1], clamp);
  const flightT = interpolate(frame, [at + 8, Math.max(at + 90, dur - 24)], [0, 1], clamp);
  const stairP = interpolate(frame, [at + 24, at + 68], [0, 1], clamp);
  const chuteP = interpolate(frame, [at + 32, at + 68], [0, 1], clamp);
  const billP = interpolate(frame, [at + 54, at + 92], [0, 1], clamp);
  const planeX = 246 + flightT * 34;
  const planeY = 130 - Math.sin(flightT * Math.PI) * 9 + Math.sin(frame * 0.05) * 2.2;
  const planeRot = -7 + Math.sin(frame * 0.04) * 1.2;
  const navOn = Math.sin(frame * 0.42) > 0.25;
  const chuteX = 452 + Math.sin(frame * 0.055) * 9;
  const chuteY = 190 + interpolate(frame, [at + 34, Math.max(at + 110, dur - 20)], [0, 1], clamp) * 16 + Math.sin(frame * 0.07) * 3;
  return (
    <Shell title="PENERBANGAN 305 · LOMPATAN MALAM" note="ILUSTRASI" dir={dir} w={w} h={h} at={at}>
      <rect x="12" y="38" width="616" height="168" fill="rgba(18,24,33,0.36)" stroke="rgba(244,240,232,0.08)" />

      {stars.map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 1.7 : 1.2} fill={iv} opacity={0.28 + 0.3 * Math.abs(Math.sin(frame * 0.045 + i * 1.7))} />
      ))}
      <circle cx="600" cy="116" r="16" fill={dir.paper} opacity="0.8" />
      <circle cx="594" cy="110" r="13" fill="rgba(6,8,12,0.94)" />
      <ellipse cx="274" cy="94" rx="72" ry="8" fill={mt} opacity="0.13" />
      <ellipse cx="520" cy="132" rx="82" ry="9" fill={mt} opacity="0.11" />

      <text x="18" y="50" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.08em" fill={a}>{c.yearLabel.toUpperCase()}</text>
      <text x="18" y="81" fontFamily={FONT.display} fontWeight="800" fontSize="16" fill={a2}>BOEING 727</text>
      <text x="18" y="97" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={mt}>FLIGHT 305 · PORTLAND–SEATTLE</text>

      <path d="M 226 64 Q 404 26 590 62" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="420" strokeDashoffset={420 * (1 - routeP)} opacity="0.85" />
      <text x="226" y="52" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2} opacity={Math.min(1, routeP * 4)}>PORTLAND</text>
      <text x="590" y="52" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2} opacity={Math.min(1, routeP * 4)}>SEATTLE</text>
      <circle cx="408" cy="45" r="3.4" fill={dg} opacity={Math.min(1, routeP * 3)} />
      <path d="M 408 50 Q 430 100 448 140" fill="none" stroke={dg} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6 * routeP" />
      <text x="466" y="112" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={a2} opacity={routeP}>CLARK COUNTY</text>

      <g transform={`translate(${planeX} ${planeY}) rotate(${planeRot})`}>
        <path d="M -100 -2 C -100 -20 -78 -30 -44 -30 L 62 -30 C 94 -30 116 -14 124 2 L 110 16 L -74 16 C -92 16 -100 10 -100 -2 Z" fill={iv} stroke={a2} strokeWidth="1.6" />
        <path d="M -80 -22 L -104 -68 L -86 -70 L -58 -24 Z" fill={a2} />
        <path d="M -112 -68 L -72 -68 L -76 -59 L -108 -59 Z" fill={a2} />
        <circle cx="-106" cy="-69" r="2.6" fill={dg} opacity={navOn ? 1 : 0.2} />
        <path d="M 8 10 L -62 46 L -24 48 L 44 12 Z" fill={pn} stroke={a2} strokeWidth="2" />
        <rect x="-52" y="2" width="26" height="12" rx="6" fill={pn} stroke={a2} strokeWidth="1.6" />
        <line x1="-92" y1="5" x2="108" y2="5" stroke={a} strokeWidth="3" opacity="0.8" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={-16 + i * 12} y="-20" width="7" height="7" rx="2" fill={pn} opacity="0.85" />
        ))}
        <path d="M 88 -20 L 108 -6 L 92 -6 L 78 -18 Z" fill={pn} opacity="0.9" />
        <rect x="-40" y="0" width="22" height="15" rx="2" fill="rgba(6,8,12,0.92)" stroke={a2} strokeWidth="1.2" />
        <g transform={`translate(-34 14) rotate(${78 - stairP * 56})`}>
          <line x1="-9" y1="0" x2="-9" y2="58" stroke={iv} strokeWidth="2" />
          <line x1="9" y1="0" x2="9" y2="58" stroke={iv} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1="-9" y1={8 + i * 9} x2="9" y2={8 + i * 9} stroke={a2} strokeWidth="2" />
          ))}
        </g>
      </g>
      <text x="126" y="146" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dg} opacity={Math.min(1, stairP * 2.4)}>TANGGA BELAKANG</text>
      <path d="M 130 150 L 166 168" fill="none" stroke={dg} strokeWidth="1.2" strokeDasharray="3 4" opacity={Math.min(1, stairP * 2.4)} />

      <g transform={`translate(${chuteX} ${chuteY})`} opacity={chuteP}>
        <path d="M -62 0 Q -62 -42 0 -46 Q 62 -42 62 0 Q 44 -10 31 0 Q 16 -12 0 0 Q -16 -12 -31 0 Q -44 -10 -62 0 Z" fill={a} opacity="0.9" stroke={iv} strokeWidth="1.6" />
        <path d="M 0 -46 Q -18 -30 -31 0" fill="none" stroke={pn} strokeWidth="1.2" opacity="0.4" />
        <path d="M 0 -46 Q 18 -30 31 0" fill="none" stroke={pn} strokeWidth="1.2" opacity="0.4" />
        <path d="M -62 0 L 0 52 M -31 0 L 0 52 M 0 0 L 0 52 M 31 0 L 0 52 M 62 0 L 0 52" fill="none" stroke={iv} strokeWidth="1.1" opacity="0.75" />
        <circle cx="0" cy="56" r="4.6" fill={iv} />
        <rect x="-6" y="60" width="12" height="19" rx="5" fill={iv} stroke={pn} strokeWidth="1.2" />
        <path d="M -6 68 L -14 60 M 6 68 L 14 60" fill="none" stroke={iv} strokeWidth="1.6" />
      </g>
      <text x="560" y="150" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={a} opacity={chuteP}>PARASUT</text>
      <path d="M 556 154 L 512 170" fill="none" stroke={a} strokeWidth="1.2" opacity={0.7 * chuteP} />

      {[0, 1, 2, 3, 4, 5].map((i) => {
        const cyc = 150;
        const fall = (((frame - at - 60 + i * 34) % cyc) + cyc) % cyc / cyc;
        const bx = 392 + i * 19 + Math.sin((frame + i * 40) * 0.05) * 9;
        const by = 214 + fall * 102;
        return (
          <g key={i} transform={`translate(${bx} ${by}) rotate(${Math.sin(frame * 0.06 + i) * 22 + i * 11})`} opacity={billP * (0.82 - fall * 0.35)}>
            <rect x="-13" y="-7" width="26" height="14" rx="2" fill={a2} stroke={pn} strokeWidth="1.2" />
            <text x="0" y="3.6" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={pn}>20</text>
          </g>
        );
      })}

      <g transform="translate(556 262)">
        <ellipse cx="0" cy="36" rx="30" ry="5" fill="rgba(6,8,12,0.5)" />
        <path d="M -22 -14 Q -29 4 -23 22 Q -18 33 0 33 Q 18 33 23 22 Q 29 4 22 -14 Q 12 -8 0 -16 Q -12 -8 -22 -14 Z" fill={a} stroke={iv} strokeWidth="1.5" />
        <rect x="-9" y="-24" width="18" height="9" rx="3" fill={a2} stroke={pn} strokeWidth="1.2" />
        <path d="M -10 -17 Q 0 -12 10 -17" fill="none" stroke={pn} strokeWidth="1.6" />
        <text x="0" y="19" textAnchor="middle" fontFamily={FONT.serif} fontWeight="700" fontSize="24" fill={pn}>$</text>
      </g>
      <text x="556" y="328" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.06em" fill={a}>US$200.000</text>

      <line x1="20" y1="318" x2="20" y2="338" stroke={a} strokeWidth="3" />
      <text x="30" y="339" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.08em" fill={iv}>36 PENUMPANG SELAMAT</text>
      <text x="622" y="339" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={mt}>NW ORIENT 305 · 1971</text>
    </Shell>
  );
}


export const SvgAnimation = DbCooperDiagram;
