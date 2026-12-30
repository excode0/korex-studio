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

function spiral(cx: number, cy: number, turns: number, maxR: number) {
  let d = "";
  const steps = 140;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * turns * Math.PI * 2;
    const r = (i / steps) * maxR;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

export function CharlesMansonDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const secondAt = at + Math.min(96, Math.max(56, dur * 0.45));
  const spiralT = interpolate(frame, [at + 8, at + 78], [0, 1], clamp);
  const onWindow = (i: number) => interpolate(frame, [at + 22 + i * 10, at + 36 + i * 10], [0, 1], clamp);
  const m1 = interpolate(frame, [at + 20, at + 40], [0, 1], clamp);
  const m2 = interpolate(frame, [secondAt, secondAt + 22], [0, 1], clamp);
  const secondSub = (c.places[1]?.label ?? "Los Feliz, Los Angeles").split(",")[0].toUpperCase();
  const chapterTag = chapter.chapter.replace(/BAB\s*·\s*/i, "").toUpperCase();
  const spiralD = spiral(492, 100, 3.2, 46);
  const windows = [
    { x: 262, y: 156, w: 36, h: 22 },
    { x: 176, y: 208, w: 44, h: 36 },
    { x: 340, y: 208, w: 44, h: 36 },
  ];
  const stars = [
    [220, 58],
    [262, 84],
    [310, 54],
    [360, 80],
    [404, 58],
    [412, 122],
    [560, 150],
    [300, 116],
  ];
  return (
    <Shell title="CIELO DRIVE — MALAM 1969" dir={dir} w={w} h={h} at={at}>
      <text x="24" y="62" fontFamily={FONT.display} fontWeight="800" fontSize="20" letterSpacing="0.05em" fill={dir.accent2}>CIELO DRIVE</text>
      <text x="24" y="80" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.1em" fill={dir.muted}>LOS ANGELES</text>
      <text x="24" y="106" fontFamily={FONT.mono} fontWeight="700" fontSize="14" letterSpacing="0.04em" fill={dir.accent}>9–10 AGUSTUS 1969</text>
      <text x="24" y="148" fontFamily={FONT.display} fontWeight="800" fontSize="32" letterSpacing="0.02em" fill={dir.accent2} opacity={0.92}>1969</text>
      <text x="620" y="52" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>{chapterTag}</text>

      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill={dir.accent2} opacity={0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 1.7))} />
      ))}
      <circle cx={590} cy={68} r={14} fill={dir.accent2} opacity={0.85} />
      <circle cx={596} cy={62} r={12} fill={dir.panel} />

      <g transform={`rotate(${frame * 0.7} 492 100)`}>
        <path d={spiralD} fill="none" stroke={dir.accent} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - spiralT} />
      </g>
      <circle cx={492} cy={100} r={3} fill={dir.accent2} opacity={spiralT} />
      <text x="492" y="166" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.12em" fill={dir.accent2} opacity={Math.min(1, spiralT * 1.5)}>HELTER SKELTER</text>
      <text x="492" y="181" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted} opacity={Math.min(1, spiralT * 1.5)}>MENURUT JAKSA</text>

      <rect x={20} y={284} width={600} height={68} fill={dir.ivory} opacity={0.025} />
      <path d="M 20 282 Q 160 272 320 280 T 620 278" fill="none" stroke={dir.accent} strokeWidth={2} opacity={0.35} />

      <line x1={62} y1={288} x2={62} y2={268} stroke={dir.accent} strokeWidth={3} />
      <polygon points="62,196 42,268 82,268" fill={dir.ivory} fillOpacity={0.05} stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" />
      <line x1={580} y1={288} x2={580} y2={270} stroke={dir.accent} strokeWidth={3} />
      <polygon points="580,204 560,272 600,272" fill={dir.ivory} fillOpacity={0.05} stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" />

      <rect x={148} y={190} width={264} height={88} fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent2} strokeWidth={3} />
      <rect x={356} y={136} width={24} height={38} fill={dir.ivory} fillOpacity={0.07} stroke={dir.accent} strokeWidth={2.5} />
      <path d="M 126 194 L 280 126 L 434 194 Z" fill={dir.ivory} fillOpacity={0.07} stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" />
      <line x1={168} y1={181} x2={392} y2={181} stroke={dir.accent} strokeWidth={1.5} opacity={0.22} />
      <line x1={194} y1={169} x2={366} y2={169} stroke={dir.accent} strokeWidth={1.5} opacity={0.18} />

      {windows.map((wd, i) => {
        const on = onWindow(i);
        return (
          <g key={i}>
            <rect x={wd.x - 4} y={wd.y - 4} width={wd.w + 8} height={wd.h + 8} fill={dir.accent} opacity={0.14 * on} />
            <rect x={wd.x} y={wd.y} width={wd.w} height={wd.h} fill={dir.accent} opacity={0.16 + 0.72 * on} stroke={dir.accent2} strokeOpacity={0.4 + 0.5 * on} strokeWidth={2} />
            <line x1={wd.x + wd.w / 2} y1={wd.y} x2={wd.x + wd.w / 2} y2={wd.y + wd.h} stroke="rgba(6,8,12,0.65)" strokeWidth={2} />
            <line x1={wd.x} y1={wd.y + wd.h / 2} x2={wd.x + wd.w} y2={wd.y + wd.h / 2} stroke="rgba(6,8,12,0.65)" strokeWidth={2} />
          </g>
        );
      })}

      <rect x={258} y={220} width={44} height={58} fill="rgba(6,8,12,0.55)" stroke={dir.accent2} strokeWidth={2.5} />
      <circle cx={294} cy={250} r={2.5} fill={dir.accent2} />
      <circle cx={248} cy={229} r={3} fill={dir.accent} opacity={0.5 + 0.4 * Math.abs(Math.sin(frame * 0.1))} />
      <rect x={250} y={278} width={60} height={6} fill={dir.ivory} opacity={0.14} />

      <line x1={72} y1={330} x2={568} y2={330} stroke={dir.ivory} strokeOpacity={0.22} strokeWidth={2} />
      <g opacity={m1}>
        <circle cx={176} cy={330} r={13} fill="none" stroke={dir.danger} strokeWidth={2} opacity={0.45} />
        <circle cx={176} cy={330} r={7} fill={dir.danger} />
        <text x={176} y={314} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.05em" fill={dir.accent2}>9 AGUSTUS 1969</text>
        <text x={176} y={350} textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>CIELO DRIVE</text>
      </g>
      <g opacity={m2}>
        <circle cx={452} cy={330} r={13} fill="none" stroke={dir.danger} strokeWidth={2} opacity={0.45} />
        <circle cx={452} cy={330} r={7} fill={dir.danger} />
        <text x={452} y={314} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.05em" fill={dir.accent2}>10 AGUSTUS 1969</text>
        <text x={452} y={350} textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>{secondSub}</text>
      </g>
    </Shell>
  );
}


export const SvgAnimation = CharlesMansonDiagram;
