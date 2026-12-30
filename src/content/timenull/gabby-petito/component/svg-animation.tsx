import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

const P0 = [70, 210] as const;
const P1 = [180, 250] as const;
const P2 = [380, 42] as const;
const P3 = [560, 98] as const;
const ROUTE = `M${P0[0]} ${P0[1]} C${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]} ${P3[0]} ${P3[1]}`;

function bez(u: number) {
  const v = 1 - u;
  const x = v * v * v * P0[0] + 3 * v * v * u * P1[0] + 3 * v * u * u * P2[0] + u * u * u * P3[0];
  const y = v * v * v * P0[1] + 3 * v * v * u * P1[1] + 3 * v * u * u * P2[1] + u * u * u * P3[1];
  const dx = 3 * v * v * (P1[0] - P0[0]) + 6 * v * u * (P2[0] - P1[0]) + 3 * u * u * (P3[0] - P2[0]);
  const dy = 3 * v * v * (P1[1] - P0[1]) + 6 * v * u * (P2[1] - P1[1]) + 3 * u * u * (P3[1] - P2[1]);
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
}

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
  const xs = ms.map((_, i) => 70 + i * (500 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 70;

  const meta = fit(`${chapter.dateLabel} · ${chapter.headline}`.toUpperCase(), 54);
  const hl = chapter.highlight ?? [];
  const fallbackChips = chapter.kind === "aftermath" ? ["Gabby Petito Act", "yayasan"] : ["Grand Teton", "bodycam"];
  const chips = (hl.length ? hl : fallbackChips).join(" · ").toUpperCase();

  const tetonRaw = c.places[0]?.label ?? "Grand Teton National Park, Wyoming";
  const tetonName = tetonRaw.split(" National")[0].toUpperCase();
  const tetonState = (tetonRaw.split(", ").pop() ?? "Wyoming").toUpperCase();
  const moabLabel = (c.places[1]?.label ?? "Moab, Utah").toUpperCase();
  const camDate = (ms[0]?.dateLabel ?? "12 Agustus 2021").toUpperCase();
  const tetonDate = (ms.find((m) => /September/i.test(m.dateLabel))?.dateLabel ?? "19 September 2021").toUpperCase();
  const notebookLabel = (c.evidence.find((e) => /notebook/i.test(e.label))?.label ?? "Notebook Laundrie").toUpperCase();

  const vanU = interpolate(frame, [at + 12, Math.max(at + 60, dur - 22)], [0, 1], clamp);
  const pos = bez(vanU);
  const bob = Math.sin(frame * 0.3) * 1.2;
  const blink = Math.sin(frame * 0.5) > 0.1 ? 1 : 0.2;

  return (
    <Shell title="GABBY PETITO · RUTE TERAKHIR" tag={chapterShort(chapter.chapter).toUpperCase()} dir={dir} w={w} h={h} at={at}>
      <text x="20" y="45" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.03em" fill={dir.ivory} opacity={0.9}>{meta}</text>
      <text x="620" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.accent}>{fit(chips, 30)}</text>

      <path d="M28 176 Q120 148 214 166 T400 150 T612 170" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.14} />
      <path d="M28 200 Q140 176 250 194 T470 174 T612 196" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.12} />
      <path d="M28 134 Q130 112 240 128 T460 112 T612 130" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.1} />
      <path d="M28 230 Q150 210 270 226 T490 208 T612 226" fill="none" stroke={dir.muted} strokeWidth={1.2} opacity={0.1} />

      <path d={ROUTE} fill="none" stroke={dir.inkDeep} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      <path d={ROUTE} fill="none" stroke={dir.muted} strokeWidth={9} strokeLinecap="round" opacity={0.28} />
      <path d={ROUTE} fill="none" stroke={dir.accent2} strokeWidth={1.4} strokeDasharray="6 8" strokeDashoffset={-frame * 0.5} opacity={0.65} />
      <path d={ROUTE} fill="none" stroke={dir.accent} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - vanU} opacity={0.75} />

      <g>
        <circle cx={P0[0]} cy={P0[1] - 10} r={15} fill={dir.danger} opacity={0.12 + 0.1 * (0.5 + 0.5 * Math.sin(frame * 0.16))} />
        <path d={`M${P0[0]} ${P0[1]} l-7 -13 a9 9 0 1 1 14 0 z`} fill={dir.panel} stroke={dir.accent2} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={P0[0]} cy={P0[1] - 18} r={3} fill={dir.accent2} />
        <text x={P0[0]} y={230} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>{moabLabel}</text>
        <text x={P0[0]} y={242} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>{camDate}</text>
      </g>
      <g>
        <circle cx={P3[0]} cy={P3[1] - 10} r={15} fill={dir.danger} opacity={0.12 + 0.1 * (0.5 + 0.5 * Math.sin(frame * 0.16 + 1))} />
        <path d={`M${P3[0]} ${P3[1]} l-7 -13 a9 9 0 1 1 14 0 z`} fill={dir.panel} stroke={dir.accent2} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={P3[0]} cy={P3[1] - 18} r={3} fill={dir.accent2} />
        <text x={P3[0]} y={118} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>{tetonName}</text>
        <text x={P3[0]} y={130} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>{tetonState}</text>
        <text x={P3[0]} y={142} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>{tetonDate}</text>
      </g>

      <g transform={`translate(${pos.x.toFixed(1)} ${(pos.y + bob).toFixed(1)}) rotate(${pos.a.toFixed(1)}) scale(0.72)`}>
        <ellipse cx={0} cy={10} rx={30} ry={6} fill={dir.inkDeep} opacity={0.55} />
        <path d="M-27 6 V-10 Q-27 -17 -20 -17 H4 L15 -5 H25 Q29 -5 29 0 V6 Z" fill={dir.ivory} stroke={dir.accent2} strokeWidth={2} strokeLinejoin="round" />
        <path d="M-21 -13 H2 L12 -4 H-21 Z" fill={dir.inkDeep} opacity={0.85} stroke={dir.accent2} strokeWidth={1.4} />
        <line x1={0} y1={-13} x2={0} y2={5} stroke={dir.accent2} strokeWidth={1.2} opacity={0.45} />
        <circle cx={25} cy={-2} r={2} fill={dir.accent2} />
        <circle cx={-15} cy={8} r={5.5} fill={dir.inkDeep} stroke={dir.ivory} strokeWidth={2} />
        <circle cx={16} cy={8} r={5.5} fill={dir.inkDeep} stroke={dir.ivory} strokeWidth={2} />
        <circle cx={-15} cy={8} r={2} fill={dir.accent2} />
        <circle cx={16} cy={8} r={2} fill={dir.accent2} />
      </g>

      <g>
        <rect x={32} y={60} width={160} height={100} rx={4} fill={dir.ink} stroke={dir.accent2} strokeWidth={2} />
        <rect x={40} y={68} width={144} height={68} fill={dir.inkDeep} stroke={dir.muted} strokeOpacity={0.35} />
        <line x1={44} y1={98} x2={180} y2={98} stroke={dir.muted} strokeWidth={1.2} opacity={0.5} />
        <polygon points="88,136 106,98 118,98 136,136" fill={dir.muted} opacity={0.22} />
        <rect x={100} y={106} width={20} height={13} rx={2} fill={dir.ivory} />
        <rect x={103} y={108} width={13} height={5} fill={dir.inkDeep} />
        <circle cx={105} cy={120} r={2} fill={dir.accent2} />
        <circle cx={115} cy={120} r={2} fill={dir.accent2} />
        <circle cx={48} cy={80} r={3} fill={dir.danger} opacity={blink} />
        <text x={55} y={84} fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.danger}>REC</text>
        <text x={178} y={84} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.accent2}>{camDate}</text>
        <text x={40} y={151} fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.06em" fill={dir.accent}>BODYCAM MOAB</text>
      </g>

      <g>
        <path d="M494 206 Q520 199 548 207 V239 Q520 231 494 238 Z" fill={dir.paper} stroke={dir.muted} strokeWidth={1.5} />
        <path d="M548 207 Q576 199 602 206 V238 Q576 231 548 239 Z" fill={dir.paper} stroke={dir.muted} strokeWidth={1.5} />
        <line x1={548} y1={207} x2={548} y2={239} stroke={dir.danger} strokeWidth={2} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <line x1={508} y1={215 + k * 8} x2={538} y2={212 + k * 8} stroke={dir.ink} strokeWidth={1.4} opacity={0.5} />
            <line x1={558} y1={212 + k * 8} x2={592} y2={215 + k * 8} stroke={dir.ink} strokeWidth={1.4} opacity={0.5} />
          </g>
        ))}
        <text x={548} y={252} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>{notebookLabel}</text>
      </g>

      <rect x={32} y={292} width={576} height={18} rx={3} fill={dir.ink} fillOpacity={0.65} stroke={dir.muted} strokeOpacity={0.22} />
      <line x1={42} y1={301} x2={598} y2={301} stroke={dir.muted} strokeWidth={1.2} strokeDasharray="10 8" opacity={0.5} />
      {curIdx > 0 ? <line x1={70} y1={301} x2={curX} y2={301} stroke={dir.accent} strokeWidth={2.2} opacity={0.85} /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 16 + i * 9);
        const x = xs[i] ?? 70;
        const cur = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            {cur ? (
              <polygon points={`${x},286 ${x + 15},301 ${x},316 ${x - 15},301`} fill="none" stroke={dir.danger} strokeWidth={1.5} opacity={0.3 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.18))} />
            ) : null}
            <polygon points={`${x},294 ${x + 7},301 ${x},308 ${x - 7},301`} fill={cur ? dir.danger : dir.panel} stroke={cur ? dir.ivory : dir.accent} strokeWidth={2} />
            <text x={x} y={284} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.danger : dir.muted}>{m.dateLabel.toUpperCase()}</text>
            <text x={x} y={328} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.ivory : dir.accent2} opacity={cur ? 1 : 0.85}>{chapterShort(m.chapter).toUpperCase()}</text>
          </g>
        );
      })}
      <text x={620} y={344} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted} opacity={0.8}>ILUSTRASI · BUKAN FOTO</text>
    </Shell>
  );
}
