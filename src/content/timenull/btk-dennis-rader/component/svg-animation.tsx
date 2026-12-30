import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 28], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} opacity={0.84 * p} />
        <rect x="1" y="1" width="638" height="358" fill="none" stroke={dir.ivory} strokeOpacity={0.22} opacity={p} />
        <text x="20" y="30" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="620" y="30" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.muted} opacity={0.85 * p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function BtkDennisRaderDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const slideEnd = at + Math.min(54, Math.max(34, dur * 0.28));
  const slide = interpolate(frame, [at + 6, slideEnd], [0, 1], clamp);
  const easedSlide = 1 - Math.pow(1 - slide, 3);
  const fx = 18 + easedSlide * 118;
  const scanY = 158 + ((t * 1.1) % 118);
  const litCount = Math.floor(Math.max(0, t - 16) / 7);
  const churchO = interpolate(frame, [at + 54, at + 76], [0, 1], clamp);
  const nameO = interpolate(frame, [at + 72, at + 94], [0, 1], clamp);
  const dateO = interpolate(frame, [at + 86, at + 108], [0, 1], clamp);
  const verdictO = interpolate(frame, [at + 100, at + 122], [0, 1], clamp);
  const flow = (t * 1.5) % 46;
  const blocks = Array.from({ length: 7 }, (_, i) => i);
  const flowBlocks = Array.from({ length: 5 }, (_, i) => i);
  return (
    <Shell title="WICHITA — DISKET YANG MEMBOCORKAN NAMA" dir={dir} w={w} h={h} at={at}>
      <defs>
        <clipPath id="btk-disk-clip">
          <rect x={0} y={0} width={222} height={360} />
        </clipPath>
      </defs>

      <text x="20" y="84" fontFamily={FONT.display} fontWeight="800" fontSize="38" letterSpacing="0.04em" fill={dir.danger}>BTK</text>
      <text x="124" y="82" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent2}>BIND · TORTURE · KILL</text>
      <text x="20" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="14" letterSpacing="0.06em" fill={dir.accent2}>{c.yearLabel}</text>
      <text x="20" y="122" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted}>WICHITA, KANSAS</text>
      <text x="20" y="142" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.16em" fill={dir.accent2}>DISKET</text>
      <text x="620" y="52" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>{chapter.dateLabel.toUpperCase()}</text>

      <rect x={214} y={140} width={180} height={164} rx={6} fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={3} />
      <rect x={228} y={160} width={152} height={118} rx={3} fill={dir.ivory} fillOpacity={0.03} stroke={dir.ivory} strokeOpacity={0.16} strokeWidth={1.5} />
      <circle cx={344} cy={148} r={3} fill={dir.danger} opacity={0.35 + 0.65 * Math.abs(Math.sin(frame * 0.12))} />
      <circle cx={356} cy={148} r={3} fill={dir.accent2} opacity={0.3 + 0.4 * Math.abs(Math.sin(frame * 0.09 + 1))} />
      <circle cx={368} cy={148} r={3} fill={dir.accent} opacity={0.3 + 0.4 * Math.abs(Math.sin(frame * 0.14 + 2))} />
      <text x={384} y={152} textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted}>DRIVE</text>

      <g clipPath="url(#btk-disk-clip)">
        <g transform={`translate(${fx} 150)`}>
          <path d="M 22 0 H 94 L 116 22 V 116 H 0 V 22 Z" fill={dir.ivory} fillOpacity={0.1} stroke={dir.accent2} strokeWidth={3} strokeLinejoin="round" />
          <rect x={42} y={8} width={44} height={32} rx={1} fill={dir.accent} opacity={0.8} />
          <rect x={64} y={12} width={16} height={24} fill="rgba(6,8,12,0.82)" />
          <rect x={14} y={52} width={88} height={50} fill={dir.paper} opacity={0.92} />
          <text x={58} y={66} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill="rgba(10,13,18,0.9)">CHRIST</text>
          <text x={58} y={80} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill="rgba(10,13,18,0.9)">LUTHERAN</text>
          <text x={58} y={94} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill="rgba(10,13,18,0.9)">CHURCH</text>
          <rect x={40} y={107} width={36} height={5} rx={1} fill={dir.accent} opacity={0.5} />
        </g>
      </g>

      <rect x={202} y={146} width={22} height={130} rx={3} fill="rgba(6,8,12,0.86)" stroke={dir.accent2} strokeWidth={2} />
      <line x1={204} y1={146} x2={204} y2={276} stroke={dir.accent2} strokeWidth={1.5} opacity={0.4} />

      <line x1={232} y1={scanY} x2={378} y2={scanY} stroke={dir.danger} strokeWidth={2.5} opacity={0.8} />
      <rect x={226} y={scanY - 4} width={8} height={8} fill={dir.danger} opacity={0.9} />

      {blocks.map((i) => {
        const lit = i <= litCount;
        return <rect key={i} x={230 + i * 22} y={280} width={14} height={12} rx={1} fill={lit ? dir.accent : dir.ivory} opacity={lit ? 0.92 : 0.14} stroke={dir.accent2} strokeOpacity={0.4} strokeWidth={1} />;
      })}

      <line x1={394} y1={230} x2={444} y2={230} stroke={dir.accent2} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.35} />
      {flowBlocks.map((i) => {
        const bx = 398 + ((flow + i * 10) % 44);
        const by = 216 + (i % 2) * 20;
        return <rect key={i} x={bx} y={by} width={8} height={12} rx={1} fill={dir.accent} opacity={0.85} />;
      })}

      <rect x={444} y={112} width={180} height={210} fill={dir.ivory} fillOpacity={0.05} stroke={dir.accent2} strokeWidth={2.5} />
      <rect x={444} y={112} width={180} height={34} fill={dir.accent} opacity={0.16} />
      <text x={460} y={136} fontFamily={FONT.mono} fontWeight="700" fontSize="16" letterSpacing="0.08em" fill={dir.accent}>METADATA</text>
      <line x1={460} y1={150} x2={608} y2={150} stroke={dir.ivory} strokeOpacity={0.22} strokeWidth={1.5} />

      <g opacity={churchO}>
        <text x={460} y={172} fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>PENULIS FILE</text>
        <text x={460} y={190} fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.02em" fill={dir.accent2}>Christ Lutheran</text>
        <text x={460} y={204} fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.02em" fill={dir.accent2}>Church</text>
      </g>
      <line x1={460} y1={216} x2={608} y2={216} stroke={dir.ivory} strokeOpacity={0.15} strokeWidth={1.5} />

      <g opacity={nameO}>
        <text x={460} y={234} fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>NAMA</text>
        <text x={460} y={258} fontFamily={FONT.display} fontWeight="800" fontSize="24" letterSpacing="0.02em" fill={dir.danger}>Dennis</text>
      </g>
      <line x1={460} y1={270} x2={608} y2={270} stroke={dir.ivory} strokeOpacity={0.15} strokeWidth={1.5} />

      <g opacity={dateO}>
        <text x={460} y={290} fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.06em" fill={dir.ivory}>25 FEB 2005</text>
      </g>
      <g opacity={verdictO}>
        <text x={460} y={308} fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>10 SEUMUR HIDUP</text>
      </g>
    </Shell>
  );
}


export const SvgAnimation = BtkDennisRaderDiagram;
