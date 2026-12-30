import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();
const dateShort = (s: string) => s.split("·")[0].trim();

const STARS: Array<[number, number]> = [
  [214, 86], [248, 104], [284, 78], [322, 94], [360, 80], [398, 106], [436, 84],
  [470, 100], [506, 78], [548, 142], [596, 146], [228, 120], [346, 72],
];

const arcPath = (r: number) => {
  const a1 = (160 * Math.PI) / 180;
  const a2 = (20 * Math.PI) / 180;
  const x1 = 526 + r * Math.cos(a1);
  const y1 = 198 - r * Math.sin(a1);
  const x2 = 526 + r * Math.cos(a2);
  const y2 = 198 - r * Math.sin(a2);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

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
  const ys = ms.map((_, i) => 78 + i * (250 / Math.max(1, ms.length - 1)));
  const curY = ys[curIdx] ?? 78;

  const meta = fit(`${chapter.dateLabel} · ${chapter.headline}`.toUpperCase(), 54);
  const hl = chapter.highlight ?? [];
  const fallbackChips = chapter.kind === "aftermath" ? ["advokasi", "My Story"] : ["280 hari", "televisi"];
  const chips = (hl.length ? hl : fallbackChips).join(" · ").toUpperCase();

  const place0 = c.places[0]?.label ?? "Salt Lake City, Utah";
  const place1 = c.places[1]?.label ?? "Sandy, Utah";
  const lsc = place0.split(",")[0].toUpperCase();
  const sandy = place1.split(",")[0].toUpperCase();
  const wakeDate = dateShort(ms[0]?.dateLabel ?? "5 Juni 2002").toUpperCase();
  const foundDate = (ms.find((m) => /2003/i.test(m.dateLabel))?.dateLabel ?? "12 Maret 2003").toUpperCase();

  const tvSource = (c.evidence.find((e) => /wanted/i.test(e.label))?.label ?? "America's Most Wanted").replace(/^Tayangan\s+/i, "").toUpperCase();
  const tvWords = tvSource.split(" ");
  const half = Math.ceil(tvWords.length / 2);
  const tv1 = tvWords.slice(0, half).join(" ");
  const tv2 = tvWords.slice(half).join(" ");

  const routeU = (t * 0.007) % 1;
  const ru = 1 - routeU;
  const dotX = ru * ru * ru * 314 + 3 * ru * ru * routeU * 356 + 3 * ru * routeU * routeU * 424 + routeU * routeU * routeU * 468;
  const dotY = ru * ru * ru * 252 + 3 * ru * ru * routeU * 198 + 3 * ru * routeU * routeU * 198 + routeU * routeU * routeU * 250;
  return (
    <Shell title="ELIZABETH SMART · 280 HARI" tag={chapterShort(chapter.chapter).toUpperCase()} dir={dir} w={w} h={h} at={at}>
      <text x="20" y="45" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.03em" fill={dir.ivory} opacity={0.9}>{meta}</text>
      <text x="620" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.accent}>{fit(chips, 30)}</text>

      <rect x={14} y={62} width={160} height={282} rx={4} fill={dir.ink} fillOpacity={0.55} stroke={dir.muted} strokeOpacity={0.24} />
      <line x1={32} y1={78} x2={32} y2={328} stroke={dir.muted} strokeWidth={2} opacity={0.3} />
      {curIdx > 0 ? <line x1={32} y1={78} x2={32} y2={curY} stroke={dir.accent} strokeWidth={2.6} /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 16 + i * 8);
        const y = ys[i] ?? 78;
        const cur = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            {cur ? <circle cx={32} cy={y} r={12} fill="none" stroke={dir.danger} strokeWidth={1.5} opacity={0.3 + 0.25 * (0.5 + 0.5 * Math.sin(frame * 0.18))} /> : null}
            <circle cx={32} cy={y} r={cur ? 7 : 4.5} fill={cur ? dir.danger : dir.panel} stroke={cur ? dir.ivory : dir.accent} strokeWidth={2} />
            <text x={46} y={y - 1} fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={cur ? dir.accent2 : dir.muted}>{dateShort(m.dateLabel).toUpperCase()}</text>
            <text x={46} y={y + 12} fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.ivory : dir.accent2} opacity={cur ? 1 : 0.82}>{chapterShort(m.chapter).toUpperCase()}</text>
          </g>
        );
      })}

      <rect x={186} y={62} width={430} height={282} rx={4} fill={dir.ink} fillOpacity={0.55} stroke={dir.muted} strokeOpacity={0.22} />

      {STARS.map(([sx, sy], i) => (
        <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r={1.4} fill={dir.accent2} opacity={0.25 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 1.7))} />
      ))}
      <circle cx={578} cy={92} r={20} fill={dir.accent2} opacity={0.07} />
      <circle cx={578} cy={92} r={11} fill={dir.accent2} opacity={0.85} />

      <polygon points="186,334 186,304 232,268 270,292 318,234 360,276 400,244 448,286 492,256 536,290 578,262 616,300 616,334" fill={dir.inkDeep} />
      <polygon points="186,334 186,304 232,268 270,292 318,234 360,276 400,244 448,286 492,256 536,290 578,262 616,300 616,334" fill="none" stroke={dir.accent} strokeWidth={1.2} opacity={0.22} />
      <rect x={187} y={300} width={428} height={43} fill={dir.inkDeep} opacity={0.95} />

      <path d="M314 252 C356 198 424 198 468 250" fill="none" stroke={dir.danger} strokeWidth={2} strokeDasharray="6 7" strokeDashoffset={-frame * 0.5} opacity={0.7} />
      <circle cx={dotX} cy={dotY} r={8} fill={dir.danger} opacity={0.18} />
      <circle cx={dotX} cy={dotY} r={4} fill={dir.danger} stroke={dir.inkDeep} strokeWidth={1.2} />

      <text x={394} y={152} textAnchor="middle" fontFamily={FONT.serif} fontSize={32} fill={dir.danger}>280 HARI</text>
      <text x={394} y={170} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.08em" fill={dir.muted}>9 BULAN DISANDERA</text>

      <rect x={200} y={234} width={112} height={66} fill={dir.ink} stroke={dir.accent2} strokeWidth={2} />
      <polygon points="190,234 256,194 322,234" fill={dir.ink} stroke={dir.accent2} strokeWidth={2} strokeLinejoin="round" />
      <rect x={292} y={202} width={10} height={24} fill={dir.ink} stroke={dir.accent2} strokeWidth={1.5} />
      <rect x={210} y={248} width={24} height={22} fill={dir.accent} fillOpacity={0.16 + 0.08 * (0.5 + 0.5 * Math.sin(frame * 0.12))} stroke={dir.accent2} strokeWidth={1.8} />
      <rect x={278} y={248} width={24} height={22} fill={dir.accent} fillOpacity={0.26 + 0.12 * (0.5 + 0.5 * Math.sin(frame * 0.14))} stroke={dir.accent2} strokeWidth={1.8} />
      <path d="M278 248 Q287 260 281 270 L302 270 L302 248 Z" fill={dir.accent} opacity={0.35} />
      <rect x={244} y={266} width={16} height={34} fill={dir.ink} stroke={dir.accent2} strokeWidth={1.6} />
      <text x={256} y={314} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>{lsc}</text>
      <text x={256} y={326} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>{wakeDate}</text>

      {[0, 1, 2].map((k) => {
        const r = 18 + ((t * 0.6 + k * 16) % 42);
        const o = Math.max(0, 1 - (r - 18) / 42) * 0.65;
        return <path key={k} d={arcPath(r)} fill="none" stroke={dir.accent2} strokeWidth={1.8} opacity={o} />;
      })}
      <line x1={526} y1={222} x2={508} y2={198} stroke={dir.accent2} strokeWidth={2} />
      <line x1={526} y1={222} x2={544} y2={198} stroke={dir.accent2} strokeWidth={2} />
      <rect x={468} y={222} width={116} height={78} rx={5} fill={dir.ink} stroke={dir.accent2} strokeWidth={2.4} />
      <rect x={478} y={232} width={96} height={46} fill={dir.panel} stroke={dir.accent} strokeWidth={1.6} />
      {[0, 1, 2].map((k) => (
        <line key={k} x1={480} y1={240 + k * 8} x2={572} y2={240 + k * 8} stroke={dir.accent} strokeWidth={1} opacity={0.16} />
      ))}
      <text x={526} y={251} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.02em" fill={dir.danger}>{tv1}</text>
      <text x={526} y={266} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.02em" fill={dir.danger}>{tv2}</text>
      <rect x={566} y={288} width={8} height={8} rx={1.5} fill={dir.muted} opacity={0.8} />
      <circle cx={500} cy={292} r={3} fill={dir.danger} opacity={0.4 + 0.5 * (0.5 + 0.5 * Math.sin(frame * 0.2))} />
      <text x={526} y={314} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={dir.accent2}>{sandy}</text>
      <text x={526} y={326} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>{foundDate}</text>

      <text x={610} y={340} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted} opacity={0.8}>ILUSTRASI · BUKAN FOTO</text>
    </Shell>
  );
}
