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

export function ChristchurchShootingsDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const draw1 = interpolate(frame, [at + 6, at + 58], [0, 1], clamp);
  const draw2 = interpolate(frame, [at + 18, at + 74], [0, 1], clamp);
  const revealEnd = at + Math.min(30, Math.max(20, dur * 0.16));
  const labelIn = interpolate(frame, [at + 4, revealEnd], [0, 1], clamp);
  const alNoor = (c.places[0]?.label ?? "Masjid Al Noor, Christchurch").split(",")[0].toUpperCase();
  const dateLabel = c.yearLabel.toUpperCase();
  const chapterTag = chapter.chapter.replace(/BAB\s*·\s*/i, "").toUpperCase();
  const patternCols = Array.from({ length: 9 }, (_, i) => 44 + i * 69);
  const patternRows = [96, 150, 204];
  const lightArc = (i: number) => {
    const r = 70 + ((t * 1.0 + i * 36) % 130);
    return { r, o: 0.5 * (1 - (r - 70) / 130) };
  };
  return (
    <Shell title="CHRISTCHURCH — DUA MASJID" dir={dir} w={w} h={h} at={at}>
      {patternRows.map((py, ri) =>
        patternCols.map((px, ci) => (
          <g key={`${ri}-${ci}`} transform={`translate(${px} ${py})`} opacity={0.09}>
            <rect x={-8} y={-8} width={16} height={16} fill="none" stroke={dir.accent2} strokeWidth={1.4} />
            <rect x={-8} y={-8} width={16} height={16} fill="none" stroke={dir.accent2} strokeWidth={1.4} transform="rotate(45)" />
          </g>
        ))
      )}

      {[0, 1, 2].map((i) => {
        const lc = lightArc(i);
        return <path key={i} d={`M ${320 - lc.r} 284 A ${lc.r} ${lc.r} 0 0 1 ${320 + lc.r} 284`} fill="none" stroke={dir.accent2} strokeWidth={2} opacity={lc.o} />;
      })}

      <g opacity={labelIn}>
        <text x="24" y="62" fontFamily={FONT.display} fontWeight="800" fontSize="17" letterSpacing="0.05em" fill={dir.accent2}>{alNoor}</text>
        <text x="24" y="82" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.08em" fill={dir.accent}>JUMAT · 13.40</text>
        <text x="616" y="62" textAnchor="end" fontFamily={FONT.display} fontWeight="800" fontSize="17" letterSpacing="0.05em" fill={dir.accent2}>LINWOOD</text>
        <text x="616" y="82" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.08em" fill={dir.accent}>{dateLabel}</text>
      </g>

      <line x1={36} y1={288} x2={604} y2={288} stroke={dir.ivory} strokeOpacity={0.25} strokeWidth={2} />

      <rect x={88} y={210} width={196} height={66} fill={dir.ivory} fillOpacity={0.06} />
      <path d="M 88 276 V 210 H 284 V 276" fill="none" stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw1} />
      <path d="M 136 210 Q 136 168 186 150 Q 236 168 236 210 Z" fill={dir.ivory} fillOpacity={0.08} />
      <path d="M 136 210 Q 136 168 186 150 Q 236 168 236 210 Z" fill="none" stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw1} />
      <line x1={186} y1={150} x2={186} y2={134} stroke={dir.accent2} strokeWidth={2.5} opacity={draw1} />
      <circle cx={186} cy={130} r={4} fill={dir.accent} opacity={draw1} />
      <rect x={88} y={202} width={196} height={8} fill={dir.accent} opacity={0.12 * draw1} />

      <rect x={58} y={136} width={24} height={140} fill={dir.ivory} fillOpacity={0.06} />
      <path d="M 58 276 V 136 H 82 V 276" fill="none" stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw1} />
      <rect x={52} y={172} width={36} height={8} fill={dir.accent} opacity={0.26 * draw1} stroke={dir.accent2} strokeWidth={1.5} />
      <path d="M 58 136 Q 70 118 82 136 Z" fill={dir.accent} fillOpacity={0.25 * draw1} stroke={dir.accent} strokeWidth={2} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw1} />
      <circle cx={70} cy={116} r={3.5} fill={dir.accent2} opacity={draw1} />

      <path d="M 112 258 V 240 Q 112 228 126 220 Q 140 228 140 240 V 258 Z" fill={dir.accent} fillOpacity={0.15 * draw1} stroke={dir.accent2} strokeWidth={2} opacity={draw1} />
      <path d="M 232 258 V 240 Q 232 228 246 220 Q 260 228 260 240 V 258 Z" fill={dir.accent} fillOpacity={0.15 * draw1} stroke={dir.accent2} strokeWidth={2} opacity={draw1} />
      <path d="M 162 276 V 248 Q 162 232 186 220 Q 210 232 210 248 V 276 Z" fill={dir.accent} fillOpacity={0.2 * draw1} stroke={dir.accent2} strokeWidth={2.5} opacity={draw1} />
      <rect x={52} y={276} width={240} height={8} fill={dir.ivory} opacity={0.08 * draw1} />

      <rect x={374} y={220} width={176} height={56} fill={dir.ivory} fillOpacity={0.06} />
      <path d="M 374 276 V 220 H 550 V 276" fill="none" stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw2} />
      <path d="M 408 220 Q 408 184 450 168 Q 492 184 492 220 Z" fill={dir.ivory} fillOpacity={0.08} />
      <path d="M 408 220 Q 408 184 450 168 Q 492 184 492 220 Z" fill="none" stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw2} />
      <line x1={450} y1={168} x2={450} y2={152} stroke={dir.accent2} strokeWidth={2.5} opacity={draw2} />
      <circle cx={450} cy={148} r={3.5} fill={dir.accent} opacity={draw2} />
      <rect x={374} y={214} width={176} height={7} fill={dir.accent} opacity={0.12 * draw2} />

      <rect x={546} y={152} width={22} height={124} fill={dir.ivory} fillOpacity={0.06} />
      <path d="M 546 276 V 152 H 568 V 276" fill="none" stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw2} />
      <rect x={540} y={186} width={34} height={8} fill={dir.accent} opacity={0.26 * draw2} stroke={dir.accent2} strokeWidth={1.5} />
      <path d="M 546 152 Q 557 134 568 152 Z" fill={dir.accent} fillOpacity={0.25 * draw2} stroke={dir.accent} strokeWidth={2} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw2} />
      <circle cx={557} cy={132} r={3} fill={dir.accent2} opacity={draw2} />

      <path d="M 384 262 V 246 Q 384 234 396 228 Q 408 234 408 246 V 262 Z" fill={dir.accent} fillOpacity={0.15 * draw2} stroke={dir.accent2} strokeWidth={2} opacity={draw2} />
      <path d="M 492 262 V 246 Q 492 234 504 228 Q 516 234 516 246 V 262 Z" fill={dir.accent} fillOpacity={0.15 * draw2} stroke={dir.accent2} strokeWidth={2} opacity={draw2} />
      <path d="M 428 276 V 250 Q 428 236 450 226 Q 472 236 472 250 V 276 Z" fill={dir.accent} fillOpacity={0.2 * draw2} stroke={dir.accent2} strokeWidth={2.5} opacity={draw2} />
      <rect x={366} y={276} width={194} height={8} fill={dir.ivory} opacity={0.08 * draw2} />

      <g opacity={labelIn}>
        <text x="320" y="342" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fill={dir.ivory}>
          <tspan fontSize="36" fill={dir.accent2}>51</tspan>
          <tspan fontSize="11" dx="10" fontFamily={FONT.mono} fontWeight="700" letterSpacing="0.18em" fill={dir.muted}>KORBAN</tspan>
        </text>
        <text x="20" y="348" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2} opacity={0.85}>{chapterTag}</text>
        <text x="620" y="348" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted}>40 TERLUKA</text>
      </g>
    </Shell>
  );
}


export const SvgAnimation = ChristchurchShootingsDiagram;
