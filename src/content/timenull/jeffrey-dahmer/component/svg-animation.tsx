import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

type ChapterLike = CustomDiagramProps["chapter"];

function Frame({ title, chapter, dir, w, h, at, children }: {
  title: string;
  chapter: ChapterLike;
  dir: ArtDirection;
  w: number;
  h: number;
  at: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], clamp);
  const tag = chapter.highlight.length ? chapter.highlight.join(" · ") : chapter.chapter;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} fillOpacity={0.9 * p} stroke={dir.ivory} strokeOpacity={0.22 * p} />
        <rect x="10" y="10" width="620" height="340" fill="none" stroke={dir.muted} strokeOpacity={0.28 * p} />
        <text x="22" y="25" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{cut(title, 38)}</text>
        <text x="618" y="25" textAnchor="end" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.06em" fill={dir.muted} opacity={p}>{cut(chapter.dateLabel.toUpperCase(), 26)}</text>
        <text x="22" y="45" fontFamily={FONT.serif} fontSize="15.5" fill={dir.ivory} opacity={p}>{cut(chapter.headline, 44)}</text>
        <text x="618" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.danger} opacity={p}>{cut(tag.toUpperCase(), 24)}</text>
        <text x="618" y="347" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted} opacity={0.75 * p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));
  const stages = (c.premiumChapters ?? c.milestones).slice(0, 6);
  const rawIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : chapter.kind === "verdict" || chapter.kind === "aftermath" ? stages.length - 1 : 0;
  const curIdx = Math.min(stages.length - 1, Math.max(0, rawIdx));
  const rise = interpolate(frame, [at + 6, at + 40], [0, 1], clamp);
  const pulse = 0.5 + 0.5 * Math.sin((frame - at) * 0.13);
  const activeY = 94 + curIdx * 35;
  const trace = interpolate(frame, [at + 24, at + 24 + Math.max(20, curIdx * 20)], [92, activeY], clamp);
  const verdictish = chapter.kind === "verdict" || chapter.kind === "aftermath";
  return (
    <Frame title="APARTEMEN 924 · MILWAUKEE" chapter={chapter} dir={dir} w={w} h={h} at={at}>
      <line x1="14" y1="296" x2="236" y2="296" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1.5" />

      <g opacity={rise} transform={`translate(0 ${12 * (1 - rise)})`}>
        <polygon points="24,106 122,64 220,106" fill={dir.panel} stroke={dir.accent2} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="152" y="58" width="18" height="28" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.8" />
        <rect x="34" y="106" width="176" height="186" fill={dir.inkDeep} stroke={dir.accent2} strokeWidth="2.2" />
        <line x1="34" y1="106" x2="210" y2="106" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth="1.4" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((col) => {
            const x = 48 + col * 40;
            const y = 120 + r * 34;
            const winP = pop(at + 16 + (r * 4 + col) * 3);
            return (
              <g key={`${r}-${col}`} opacity={winP}>
                <rect x={x} y={y} width="22" height="24" fill={dir.accent2} fillOpacity={(r + col) % 3 === 0 ? 0.04 : 0.14} stroke={dir.muted} strokeOpacity={0.7} strokeWidth="1.2" />
                <line x1={x + 11} y1={y} x2={x + 11} y2={y + 24} stroke={dir.muted} strokeOpacity={0.35} strokeWidth="1" />
                <line x1={x} y1={y + 12} x2={x + 22} y2={y + 12} stroke={dir.muted} strokeOpacity={0.35} strokeWidth="1" />
              </g>
            );
          })
        )}
        <rect x="106" y="252" width="32" height="40" fill={dir.panel} stroke={dir.accent} strokeWidth="1.8" />
        <circle cx="132" cy="272" r="1.8" fill={dir.accent} />
        <circle cx="162" cy="100" r="9" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1.2" />
        <line x1="162" y1="91" x2="162" y2="109" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1" />
        <line x1="153" y1="100" x2="171" y2="100" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1" />

        <rect x="86" y="152" width="26" height="28" fill={dir.inkDeep} stroke={dir.danger} strokeWidth="2.2" />
        <text x="99" y="170" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>213</text>
        <rect x="82" y="148" width="34" height="36" fill="none" stroke={dir.danger} strokeWidth="1.4" opacity={0.25 + 0.5 * pulse * rise} />
      </g>

      {[0, 1, 2].map((i) => {
        const ph = (frame - at) * 0.08 + i * 1.15;
        const x0 = 216 + i * 7;
        const y0 = 132 + i * 12 + Math.sin(ph) * 2;
        return <path key={i} d={`M${x0} ${y0} q5 -6 10 0 t10 0`} fill="none" stroke={dir.danger} strokeWidth="1.8" strokeLinecap="round" opacity={0.35 + 0.3 * rise} />;
      })}
      <text x="224" y="180" fontFamily={FONT.mono} fontSize="10" fill={dir.muted} opacity={0.8 * rise}>KELUHAN TETANGGA</text>
      <text x="224" y="192" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger} opacity={0.85 * rise}>BAU BUSUK</text>

      <g opacity={pop(at + 30)} transform={`translate(0 ${8 * (1 - pop(at + 30))})`}>
        <g transform="rotate(6 286 112)">
          <rect x="254" y="70" width="66" height="80" fill={dir.paper} fillOpacity={0.4} />
        </g>
        <g transform="rotate(-4 280 116)">
          <rect x="246" y="76" width="68" height="84" fill={dir.paper} />
          <rect x="252" y="82" width="56" height="52" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1.2" />
          <rect x="258" y="88" width="44" height="40" fill="none" stroke={dir.accent2} strokeOpacity={0.35} strokeDasharray="3 3" />
          <line x1="258" y1="88" x2="266" y2="96" stroke={dir.accent2} strokeOpacity={0.5} strokeWidth="1.2" />
          <line x1="302" y1="88" x2="294" y2="96" stroke={dir.accent2} strokeOpacity={0.5} strokeWidth="1.2" />
          <line x1="258" y1="128" x2="266" y2="120" stroke={dir.accent2} strokeOpacity={0.5} strokeWidth="1.2" />
          <line x1="302" y1="128" x2="294" y2="120" stroke={dir.accent2} strokeOpacity={0.5} strokeWidth="1.2" />
          <text x="280" y="151" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.paperInk}>POLAROID</text>
        </g>
      </g>

      <g opacity={pop(at + 44)}>
        <circle cx="266" cy="212" r="11" fill="none" stroke={dir.accent} strokeWidth="3" />
        <circle cx="294" cy="224" r="11" fill="none" stroke={dir.accent} strokeWidth="3" />
        <circle cx="266" cy="212" r="5" fill="none" stroke={dir.accent} strokeOpacity={0.6} strokeWidth="1.6" />
        <circle cx="294" cy="224" r="5" fill="none" stroke={dir.accent} strokeOpacity={0.6} strokeWidth="1.6" />
        <path d="M276 214 Q284 216 285 220" fill="none" stroke={dir.accent} strokeWidth="3" strokeLinecap="round" />
        <text x="280" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent2}>BORGOL</text>
      </g>

      <text x="280" y="290" textAnchor="middle" fontFamily={FONT.serif} fontSize="25" fill={dir.danger} opacity={pop(at + 58)}>17 KORBAN</text>
      <text x="280" y="305" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.muted} opacity={0.85 * pop(at + 68)}>KORBAN RESMI · 1978–1991</text>

      <line x1="356" y1="92" x2="356" y2={94 + (stages.length - 1) * 35} stroke={dir.muted} strokeOpacity={0.35} strokeWidth="1.5" />
      <line x1="356" y1="92" x2="356" y2={Math.max(92, trace)} stroke={dir.accent} strokeWidth="2" opacity={0.85} />
      {stages.map((m, i) => {
        const p = pop(at + 20 + i * 20);
        const y = 90 + i * 35;
        const active = i === curIdx;
        const name = m.chapter.replace(/^BAB\s*·\s*/, "");
        return (
          <g key={m.chapter} opacity={p}>
            {active ? <rect x="346" y={y - 9} width="274" height="29" fill={dir.danger} fillOpacity={verdictish ? 0.14 : 0.1} /> : null}
            <rect x="346" y={y - 9} width="2.5" height="29" fill={active ? dir.danger : dir.accent} opacity={active ? 1 : 0.35} />
            <circle cx="356" cy={y + 2} r={active ? 6 : 4} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.muted} strokeWidth={active ? 1.5 : 1.2} />
            <text x="374" y={y} fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={active ? dir.danger : dir.accent2}>{cut(m.dateLabel.toUpperCase(), 20)}</text>
            <text x="374" y={y + 14} fontFamily={FONT.mono} fontSize="10" fill={dir.ivory} opacity={active ? 1 : 0.72}>{cut(name.toUpperCase(), 28)}</text>
          </g>
        );
      })}
    </Frame>
  );
}
