import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.muted} opacity={p}>SKEMA</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function GoldenStateKillerDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ramp = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const t = Math.max(0, frame - at);
  const drawHelix = ramp(at + 4, at + 52);
  const pStem = ramp(at + 20, at + 48);
  const pConv = ramp(at + 56, at + 92);
  const badge = pop(at + 86);
  const years = Math.round(interpolate(frame, [at + 8, at + 54], [0, 44], clamp));

  const cx = 188;
  const top = 92;
  const span = 218;
  const amp = 44;
  const phase0 = t * 0.026;
  const strandA: string[] = [];
  const strandB: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const u = i / 36;
    const y = top + u * span;
    const dx = Math.sin(u * Math.PI * 3.1 + phase0) * amp;
    strandA.push(`${i === 0 ? "M" : "L"} ${(cx + dx).toFixed(1)} ${y.toFixed(1)}`);
    strandB.push(`${i === 0 ? "M" : "L"} ${(cx - dx).toFixed(1)} ${y.toFixed(1)}`);
  }
  const rungs: Array<{ x1: number; x2: number; y: number; i: number }> = [];
  for (let i = 0; i < 17; i++) {
    const u = (i + 0.5) / 17;
    const y = top + u * span;
    const dx = Math.sin(u * Math.PI * 3.1 + phase0) * amp;
    rungs.push({ x1: cx + dx, x2: cx - dx, y, i });
  }
  const lit = (i: number) => {
    const wv = ((t * 0.18 - i) % 17 + 17) % 17;
    return Math.max(0, 1 - wv / 3);
  };

  const root = { x: 472, y: 88 };
  const kids = [372, 430, 510, 568].map((x) => ({ x, y: 156 }));
  const conv = [
    "M372 166 C372 206 436 214 464 232",
    "M430 166 C430 202 452 214 466 232",
    "M510 166 C510 202 490 214 478 232",
    "M568 166 C568 206 508 214 480 232",
  ];

  return (
    <Shell title="GEDMATCH — SILSILAH DNA KELUARGA" dir={dir} w={w} h={h} at={at}>
      <line x1="318" y1="46" x2="318" y2="336" stroke="rgba(244,240,232,0.14)" strokeWidth="1.2" strokeDasharray="4 6" />

      <text x="24" y="56" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.08em" fill={dir.accent2}>1976–2018</text>
      <text x="24" y="102" fontFamily={FONT.serif} fontSize="40" fill={dir.accent}>{years}</text>
      <text x="78" y="102" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.1em" fill={dir.accent2}>TAHUN</text>
      <text x="26" y="124" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.08em" fill={dir.muted}>DNA TKP LAMA</text>

      <path d={strandA.join(" ")} fill="none" stroke={dir.accent} strokeWidth="3.2" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawHelix} />
      <path d={strandB.join(" ")} fill="none" stroke={dir.accent2} strokeWidth="3.2" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawHelix} />
      {rungs.map((r) => {
        const L = lit(r.i);
        const vis = Math.min(1, drawHelix * 2);
        const col = L > 0.5 ? dir.accent : dir.accent2;
        return (
          <g key={r.i} opacity={vis}>
            <line x1={r.x1} y1={r.y} x2={r.x2} y2={r.y} stroke={col} strokeWidth={2 + L * 2.2} opacity={0.3 + L * 0.7} strokeLinecap="round" />
            <circle cx={r.x1} cy={r.y} r={2.6 + L * 1.6} fill={col} />
            <circle cx={r.x2} cy={r.y} r={2.6 + L * 1.6} fill={col} />
          </g>
        );
      })}

      <text x={root.x} y="56" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.06em" fill={dir.accent}>GEDmatch</text>
      <g opacity={pop(at + 14)}>
        <circle cx={root.x} cy={root.y} r={15} fill="rgba(6,8,12,0.9)" stroke={dir.accent} strokeWidth="2.5" />
        <circle cx={root.x} cy={root.y} r={5} fill={dir.accent} />
      </g>
      <path d="M472 102 L472 128 M372 146 L372 128 L568 128 L568 146 M430 146 L430 128 M510 146 L510 128" fill="none" stroke={dir.accent2} strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pStem} />
      {kids.map((k, i) => {
        const p = pop(at + 24 + i * 7);
        return (
          <g key={k.x} opacity={p} transform={`translate(${k.x} ${k.y}) scale(${0.6 + p * 0.4}) translate(${-k.x} ${-k.y})`}>
            <circle cx={k.x} cy={k.y} r={10} fill="rgba(6,8,12,0.9)" stroke={dir.accent2} strokeWidth="2" />
            <circle cx={k.x} cy={k.y} r={3} fill={dir.accent2} />
          </g>
        );
      })}
      {conv.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={dir.danger} strokeWidth="1.8" strokeLinecap="round" opacity={0.85} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pConv} />
      ))}

      {badge > 0 ? [0, 1, 2].map((i) => {
        const pr = ((t + i * 20) % 60) / 60;
        return <circle key={i} cx={472} cy={250} r={18 + pr * 34} fill="none" stroke={dir.danger} strokeWidth="1.6" opacity={(1 - pr) * 0.5 * badge} />;
      }) : null}
      <g opacity={badge} transform={`translate(472 250) scale(${0.6 + badge * 0.4}) translate(-472 -250)`}>
        <circle cx="472" cy="250" r="18" fill={dir.danger} opacity="0.92" />
        <circle cx="472" cy="250" r="18" fill="none" stroke={dir.ivory} strokeWidth="1.5" opacity="0.55" />
        <circle cx="472" cy="250" r="6" fill={dir.ivory} />
      </g>
      <g opacity={badge} transform={`translate(472 288) scale(${0.7 + badge * 0.3}) translate(-472 -288)`}>
        <rect x="404" y="274" width="136" height="26" rx="13" fill="rgba(6,8,12,0.88)" stroke={dir.danger} strokeWidth="1.8" />
        <text x="472" y="291.5" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.08em" fill={dir.danger}>COCOK DNA</text>
      </g>
      <text x="472" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.06em" fill={dir.accent2} opacity={badge}>24 APRIL 2018</text>
      <text x="472" y="342" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.12em" fill={dir.accent2} opacity={badge}>DNA KELUARGA</text>
    </Shell>
  );
}


export const SvgAnimation = GoldenStateKillerDiagram;
