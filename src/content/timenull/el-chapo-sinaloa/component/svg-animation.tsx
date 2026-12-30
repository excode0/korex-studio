import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const short = (s: string) => s.split(/[,(\u2014\u2013]/)[0].trim();
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

const TUNNEL = "M150 132 V170 Q150 192 172 192 H458 Q480 192 480 170 V132";
const LIGHTS = [204, 252, 300, 348, 396, 444];
const TIES = Array.from({ length: 18 }, (_, i) => 180 + i * 16);

function Shell({ title, tag, dir, w, h, at = 16, children }: { title: string; tag: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 26], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} opacity={0.86 * p} />
        <rect x="1" y="1" width="638" height="358" fill="none" stroke={dir.ivory} strokeOpacity={0.22} opacity={p} />
        <text x="20" y="26" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="620" y="26" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.muted} opacity={0.9 * p}>{tag}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-")
    ? Math.min(ms.length - 1, Math.max(0, Number(chapter.id.slice(4)) - 1))
    : chapter.kind === "verdict" || chapter.kind === "aftermath"
      ? ms.length - 1
      : 0;
  const xs = ms.map((_, i) => 66 + i * (496 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 66;

  const tunT = interpolate(frame, [at + 22, Math.max(at + 70, dur - 26)], [0, 1], clamp);
  const markerX = 172 + tunT * 286;
  const markerY = 192 + Math.sin(frame * 0.28) * 1.4;

  const meta = fit(`${chapter.dateLabel} · ${chapter.headline}`.toUpperCase(), 54);
  const hl = chapter.highlight ?? [];
  const chips = (hl.length ? hl : ["terowongan", "keranjang cucian"]).join(" · ").toUpperCase();
  const title = "EL CHAPO · DUA KALI KABUR";

  return (
    <Shell title={title} tag={chapterShort(chapter.chapter).toUpperCase()} dir={dir} w={w} h={h} at={at}>
      <text x="20" y="45" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.03em" fill={dir.ivory} opacity={0.9}>{meta}</text>
      <text x="620" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.accent}>{fit(chips, 30)}</text>

      <path d="M30 158 Q160 150 300 158 T610 156" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.16} />
      <path d="M30 169 Q170 163 310 170 T610 167" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.12} />
      <path d="M30 238 Q170 232 320 238 T610 236" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.1} />

      {[280, 350, 420].map((x) => (
        <line key={x} x1={x} y1={132} x2={x} y2={177} stroke={dir.accent2} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.5} />
      ))}
      <line x1="34" y1="132" x2="606" y2="132" stroke={dir.accent} strokeWidth={1.6} opacity={0.5} />

      <path d={TUNNEL} fill="none" stroke={dir.inkDeep} strokeWidth={32} strokeLinecap="round" />
      <line x1="174" y1={177} x2="456" y2={177} stroke={dir.accent2} strokeWidth={1.4} opacity={0.35} />
      <line x1="174" y1={207} x2="456" y2={207} stroke={dir.accent2} strokeWidth={1.4} opacity={0.35} />
      {TIES.map((x) => (
        <line key={x} x1={x} y1={184} x2={x} y2={200} stroke={dir.muted} strokeWidth={1.4} opacity={0.5} />
      ))}
      <line x1="174" y1="187" x2="456" y2="187" stroke={dir.accent2} strokeWidth={1.2} opacity={0.6} />
      <line x1="174" y1="197" x2="456" y2="197" stroke={dir.accent2} strokeWidth={1.2} opacity={0.6} />
      {LIGHTS.map((x, i) => {
        const o = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.16 - i * 0.9));
        return (
          <g key={x}>
            <circle cx={x} cy={183} r={7} fill={dir.accent} opacity={0.1 * o} />
            <circle cx={x} cy={183} r={2.4} fill={dir.accent} opacity={o} />
          </g>
        );
      })}
      <line x1="174" y1="192" x2="456" y2="192" stroke={dir.accent2} strokeWidth={1} opacity={0.16} />
      {tunT > 0.002 ? <line x1={172} y1={192} x2={markerX} y2={192} stroke={dir.danger} strokeWidth={2} opacity={0.55} strokeDasharray="3 4" /> : null}
      <circle cx={markerX} cy={markerY} r={11} fill={dir.danger} opacity={0.18} />
      <circle cx={markerX} cy={markerY} r={5.2} fill={dir.danger} stroke={dir.ivory} strokeWidth={1.4} />

      <rect x={44} y={68} width={124} height={64} fill={dir.ink} stroke={dir.accent} strokeWidth={2.2} />
      <polygon points="36,68 106,50 176,68" fill={dir.inkDeep} stroke={dir.accent} strokeWidth={2.2} strokeLinejoin="round" />
      {[56, 82, 108, 134].map((x) => (
        <g key={x}>
          <rect x={x} y={80} width={16} height={28} fill="none" stroke={dir.accent2} strokeWidth={1.8} />
          <line x1={x + 8} y1={80} x2={x + 8} y2={108} stroke={dir.accent2} strokeWidth={1.2} opacity={0.8} />
        </g>
      ))}

      <rect x={466} y={88} width={126} height={44} fill={dir.ink} stroke={dir.accent} strokeWidth={2.2} />
      <polygon points="456,88 529,56 602,88" fill={dir.inkDeep} stroke={dir.accent} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={486} y={98} width={24} height={20} fill="none" stroke={dir.accent2} strokeWidth={1.8} />
      <line x1={498} y1={98} x2={498} y2={118} stroke={dir.accent2} strokeWidth={1.2} />
      <line x1={486} y1={108} x2={510} y2={108} stroke={dir.accent2} strokeWidth={1.2} />
      <rect x={546} y={100} width={22} height={32} fill="none" stroke={dir.accent2} strokeWidth={1.8} />
      <circle cx={562} cy={116} r={1.6} fill={dir.accent2} />

      <g>
        <rect x={206} y={111} width={32} height={18} rx={2} fill={dir.ink} stroke={dir.accent2} strokeWidth={1.8} />
        <circle cx={209} cy={107} r={4} fill={dir.accent} />
        <circle cx={220} cy={104} r={5} fill={dir.muted} />
        <circle cx={232} cy={107} r={4} fill={dir.accent2} />
        <circle cx={214} cy={132} r={3.2} fill={dir.ink} stroke={dir.accent2} strokeWidth={1.6} />
        <circle cx={232} cy={132} r={3.2} fill={dir.ink} stroke={dir.accent2} strokeWidth={1.6} />
      </g>
      <text x={222} y={96} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>KERANJANG CUCIAN</text>

      <text x={106} y={146} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>SEL</text>
      <text x={529} y={146} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>RUMAH KOSONG</text>

      <text x={320} y={220} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={11} fill={dir.accent}>1,5 KM</text>
      <line x1={252} y1={227} x2={388} y2={227} stroke={dir.muted} strokeWidth={1.4} />
      {[252, 320, 388].map((x) => (
        <line key={x} x1={x} y1={222} x2={x} y2={232} stroke={dir.accent} strokeWidth={1.6} />
      ))}

      <line x1={66} y1={300} x2={562} y2={300} stroke={dir.muted} strokeWidth={2} opacity={0.28} />
      {curIdx > 0 ? <line x1={66} y1={300} x2={curX} y2={300} stroke={dir.accent} strokeWidth={2.6} /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 20 + i * 10);
        const x = xs[i] ?? 66;
        const cur = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            {cur ? (
              <circle cx={x} cy={300} r={13} fill="none" stroke={dir.danger} strokeWidth={1.6} opacity={0.35 + 0.25 * (0.5 + 0.5 * Math.sin(frame * 0.18))} />
            ) : null}
            <circle cx={x} cy={300} r={cur ? 8 : 5} fill={cur ? dir.danger : dir.panel} stroke={cur ? dir.ivory : dir.accent} strokeWidth={2} />
            <text
              x={i === 0 ? 18 : i === ms.length - 1 ? 622 : x}
              y={288}
              textAnchor={i === 0 ? "start" : i === ms.length - 1 ? "end" : "middle"}
              fontFamily={FONT.mono}
              fontWeight="700"
              fontSize={10.5}
              fill={cur ? dir.danger : dir.muted}
            >{m.dateLabel.toUpperCase()}</text>
            <text x={x} y={324} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.ivory : dir.accent2} opacity={cur ? 1 : 0.85}>{chapterShort(m.chapter).toUpperCase()}</text>
          </g>
        );
      })}
      <text x={620} y={342} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted} opacity={0.8}>ILUSTRASI · BUKAN FOTO</text>
    </Shell>
  );
}
