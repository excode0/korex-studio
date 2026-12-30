import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], CLAMP);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted} opacity={p}>ILUSTRASI</text>
        <line x1="18" y1="38" x2="622" y2="38" stroke="rgba(244,240,232,0.14)" strokeWidth="1" opacity={p} />
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function ScottPetersonDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const town = (c.places[0]?.label.split(",")[0] ?? "Modesto").toUpperCase();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const bob = Math.sin(t * 0.075) * 5;
  const tilt = Math.sin(t * 0.075 + 0.7) * 2.2;
  const span = Math.max(40, Math.min(80, dur - at - 90));
  const chainT = interpolate(frame, [at + 26, at + 26 + span], [0, 1], CLAMP);
  const chainLen = 6 + chainT * 42;
  const cardAt = at + 32 + span;
  const card = pop(cardAt);
  const wavePath = (y: number, amp: number) => `M-80 ${y} q16 ${-amp} 32 0` + " t32 0".repeat(27);
  const nodes = [
    { x: 150, label: "24 DESEMBER 2002" },
    { x: 320, label: "APRIL 2003" },
    { x: 500, label: "2004 · VONIS MATI" },
  ];

  return (
    <Shell title="TELUK SAN FRANCISCO · PERAHU & RANTAI" dir={dir} w={w} h={h} at={at}>
      <rect x="1" y="38" width="638" height="170" fill="rgba(72,185,167,0.04)" />
      <rect x="1" y="208" width="638" height="118" fill="rgba(137,147,163,0.10)" />
      <line x1="1" y1="208" x2="639" y2="208" stroke="rgba(244,240,232,0.22)" strokeWidth="1.4" />
      <text x="18" y="52" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{chapter.dateLabel.toUpperCase()}</text>

      <path d="M1 208 Q36 194 88 199 Q138 191 190 207 L190 208 Z" fill="rgba(244,240,232,0.07)" />
      <g transform="translate(60 166)">
        <rect x="34" y="-2" width="7" height="14" fill="rgba(6,8,12,0.85)" stroke={dir.accent2} strokeWidth="1.2" />
        <polygon points="-6,14 23,-6 52,14" fill="rgba(6,8,12,0.85)" stroke={dir.accent2} strokeWidth="2" strokeLinejoin="round" />
        <rect x="0" y="14" width="46" height="28" fill="rgba(6,8,12,0.85)" stroke={dir.accent2} strokeWidth="2" />
        <rect x="10" y="22" width="9" height="9" fill="rgba(72,185,167,0.3)" stroke={dir.accent2} strokeWidth="1" />
        <rect x="28" y="24" width="8" height="18" fill="rgba(72,185,167,0.12)" stroke={dir.accent2} strokeWidth="1" />
      </g>
      <text x="83" y="150" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2}>{town}</text>
      <text x="622" y="198" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent2}>TELUK SAN FRANCISCO</text>

      {[0, 1, 2].map((i) => {
        const ph = (t * 0.9 + i * 24) % 72;
        const rx = 100 + ph * 1.3;
        return <ellipse key={i} cx="256" cy="244" rx={rx} ry={rx * 0.26} fill="none" stroke={dir.accent2} strokeWidth="1.5" opacity={Math.max(0, 0.45 * (1 - ph / 72))} />;
      })}

      <g transform={`translate(0 ${bob}) rotate(${tilt} 256 236)`}>
        <path d="M146 226 H366 L332 258 H182 Z" fill="rgba(18,24,33,0.96)" stroke={dir.accent} strokeWidth="3" strokeLinejoin="round" />
        <line x1="150" y1="228" x2="362" y2="228" stroke="rgba(244,240,232,0.25)" strokeWidth="1.4" />
        <rect x="238" y="186" width="62" height="40" fill="rgba(6,8,12,0.92)" stroke={dir.ivory} strokeWidth="2.2" />
        <rect x="232" y="180" width="74" height="8" rx="2" fill={dir.accent2} />
        <rect x="246" y="196" width="18" height="14" fill="rgba(137,147,163,0.35)" stroke={dir.accent2} strokeWidth="1.2" />
        <rect x="270" y="196" width="18" height="14" fill="rgba(137,147,163,0.35)" stroke={dir.accent2} strokeWidth="1.2" />
        <line x1="300" y1="186" x2="300" y2="134" stroke={dir.ivory} strokeWidth="2.2" />
        <line x1="300" y1="140" x2="322" y2="150" stroke={dir.accent2} strokeWidth="1.6" />
        <polygon points="300,134 318,140 300,146" fill={dir.danger} />
        <line x1="330" y1="216" x2="362" y2="216" stroke={dir.accent2} strokeWidth="1.6" />
        <line x1="336" y1="216" x2="336" y2="226" stroke={dir.accent2} strokeWidth="1.4" />
        <line x1="356" y1="216" x2="356" y2="226" stroke={dir.accent2} strokeWidth="1.4" />
        <path d="M168 216 L120 170" fill="none" stroke={dir.accent2} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M120 170 Q112 196 132 236" fill="none" stroke="rgba(244,240,232,0.4)" strokeWidth="1" strokeDasharray="3 4" />
      </g>

      <line x1="340" y1="250" x2="340" y2={250 + chainLen} stroke={dir.ivory} strokeWidth="2.6" strokeDasharray="6 4" opacity="0.85" />
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.85 + i * 20) % 60;
        const rx = 8 + ph * 1.7;
        return <ellipse key={i} cx="340" cy="250" rx={rx} ry={rx * 0.28} fill="none" stroke={dir.accent} strokeWidth="1.6" opacity={Math.max(0, 0.55 * (1 - ph / 60)) * chainT} />;
      })}
      <g transform={`translate(340 ${250 + chainLen})`} opacity="0.92">
        <circle cx="0" cy="-1" r="4" fill="none" stroke={dir.ivory} strokeWidth="2" />
        <line x1="0" y1="3" x2="0" y2="21" stroke={dir.ivory} strokeWidth="2.4" />
        <path d="M-13 11 Q-12 21 0 22 Q12 21 13 11" fill="none" stroke={dir.accent} strokeWidth="2.6" strokeLinecap="round" />
        <line x1="-9" y1="8" x2="-15" y2="12" stroke={dir.accent} strokeWidth="2.4" />
        <line x1="9" y1="8" x2="15" y2="12" stroke={dir.accent} strokeWidth="2.4" />
      </g>

      <g transform={`translate(${-((t * 1.2) % 64)} 0)`}>
        <path d={wavePath(270, 7)} fill="none" stroke="rgba(244,240,232,0.22)" strokeWidth="1.8" />
      </g>
      <g transform={`translate(${-((t * 1.8) % 64)} 0)`}>
        <path d={wavePath(292, 9)} fill="none" stroke="rgba(244,240,232,0.16)" strokeWidth="1.8" />
      </g>
      <g transform={`translate(${-((t * 2.3) % 64)} 0)`}>
        <path d={wavePath(314, 6)} fill="none" stroke="rgba(244,240,232,0.12)" strokeWidth="1.8" />
      </g>

      <g transform={`translate(0 ${(1 - card) * 10})`} opacity={card}>
        <rect x="436" y="54" width="184" height="98" rx="5" fill="rgba(6,8,12,0.88)" stroke={dir.danger} strokeWidth="2" />
        <g transform="translate(584 76) rotate(-30) scale(0.55)">
          <rect x="-24" y="-10" width="48" height="17" rx="4" fill={dir.danger} />
          <rect x="-4" y="6" width="8" height="38" rx="4" fill={dir.accent2} />
        </g>
        <text x="448" y="100" fontFamily={FONT.serif} fontSize="30" fill={dir.danger}>2020</text>
        <text x="448" y="120" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.04em" fill={dir.ivory}>MATI DIBATALKAN</text>
        <text x="448" y="137" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>MAHKAMAH AGUNG CALIFORNIA</text>
      </g>

      <rect x="1" y="326" width="638" height="33" fill="rgba(6,8,12,0.65)" />
      <line x1="60" y1="349" x2="580" y2="349" stroke="rgba(244,240,232,0.28)" strokeWidth="2" />
      {nodes.map((n, i) => {
        const p = pop(at + 20 + i * 22);
        return (
          <g key={i} opacity={p}>
            <circle cx={n.x} cy="349" r={6 * (0.5 + 0.5 * p)} fill={dir.panel} stroke={i === 0 ? dir.accent : i === 1 ? dir.accent2 : dir.danger} strokeWidth="2.4" />
            <circle cx={n.x} cy="349" r={2.4 * p} fill={i === 0 ? dir.accent : i === 1 ? dir.accent2 : dir.danger} />
            <text x={n.x} y="340" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.04em" fill={i === 2 ? dir.danger : dir.ivory}>{n.label}</text>
          </g>
        );
      })}
    </Shell>
  );
}


export const SvgAnimation = ScottPetersonDiagram;
