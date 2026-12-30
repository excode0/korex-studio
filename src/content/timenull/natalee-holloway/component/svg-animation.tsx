import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

const ISLAND =
  "M78 176 C92 142 128 112 170 104 C210 96 250 110 282 138 C306 158 322 186 312 206 C300 224 262 220 226 206 C190 192 156 196 124 194 C100 192 70 194 78 176 Z";
const CONTOUR =
  "M104 172 C118 148 144 128 176 122 C208 116 238 126 262 148 C280 164 292 182 286 196";
const STAGE_LABELS = ["MALAM ITU", "TIGA DITANGKAP", "FLORES · LIMA", "VONIS 28 TH", "MENGAKU 2023"];

function Shell({
  title,
  tag,
  headline,
  highlight,
  dir,
  w,
  h,
  at = 16,
  children,
}: {
  title: string;
  tag: string;
  headline: string;
  highlight: string;
  dir: ArtDirection;
  w: number;
  h: number;
  at?: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} fillOpacity={0.92 * p} />
        <rect x="1" y="1" width="638" height="358" fill="none" stroke={dir.ivory} strokeOpacity={0.22 * p} />
        <circle cx="26" cy="20" r="3" fill="none" stroke={dir.accent2} strokeWidth="1.2" opacity={p} />
        <line x1="26" y1="12" x2="26" y2="28" stroke={dir.accent2} strokeWidth="1" opacity={0.7 * p} />
        <line x1="18" y1="20" x2="34" y2="20" stroke={dir.accent2} strokeWidth="1" opacity={0.7 * p} />
        <text x="42" y="24" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent} opacity={p}>
          {title}
        </text>
        <text x="620" y="24" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted} opacity={p}>
          {tag}
        </text>
        <text x="20" y="45" fontFamily={FONT.serif} fontSize="16" fill={dir.ivory} opacity={p}>
          {headline}
        </text>
        <text x="620" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.danger} opacity={p}>
          {highlight}
        </text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  void dur;
  const pop = (f: number) =>
    Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-")
    ? Math.min(ms.length - 1, Math.max(0, Number(chapter.id.slice(4)) - 1))
    : chapter.kind === "verdict" || chapter.kind === "aftermath"
      ? ms.length - 1
      : 0;
  const xs = ms.map((_, i) => 64 + i * (512 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 64;

  const isleP = interpolate(frame, [at + 4, at + 54], [0, 1], clamp);
  const pinP = pop(at + 30);
  const scanU = 0.5 - 0.5 * Math.cos(t * 0.035 + 0.6);
  const scanX = 30 + 320 * scanU;
  const boatP = pop(at + 40);
  const cardA = pop(at + 18);
  const cardB = pop(at + 32);
  const cardC = pop(at + 46);
  const focusPeru = curIdx === 3 || chapter.kind === "verdict";
  const focusAck = curIdx === 4 || chapter.kind === "verdict";
  const glow = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.14));
  const caption = cut(chapter.lines[0] ?? chapter.headline, 104);

  return (
    <Shell
      title="NATALEE HOLLOWAY · ARUBA"
      tag={cut(`${chapterShort(chapter.chapter).toUpperCase()} · ILUSTRASI`, 36)}
      headline={cut(chapter.headline, 40)}
      highlight={cut(chapter.highlight.join(" · ").toUpperCase(), 26)}
      dir={dir}
      w={w}
      h={h}
      at={at}
    >
      <defs>
        <clipPath id="korex-natalee-map">
          <rect x="21" y="65" width="338" height="178" rx="3" />
        </clipPath>
      </defs>

      <rect x="20" y="64" width="340" height="180" rx="4" fill={dir.inkDeep} stroke={dir.muted} strokeOpacity="0.35" strokeWidth="1.4" />

      <g clipPath="url(#korex-natalee-map)">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} x1={22 + i * 34} y1="65" x2={22 + i * 34} y2="244" stroke={dir.muted} strokeOpacity="0.12" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="20" y1={66 + i * 30} x2="360" y2={66 + i * 30} stroke={dir.muted} strokeOpacity="0.12" strokeWidth="1" />
        ))}

        {[0, 1, 2, 3].map((i) => {
          const ph = ((t + i * 26) % 104) / 104;
          return (
            <circle
              key={i}
              cx="126"
              cy="154"
              r={10 + ph * 88}
              fill="none"
              stroke={dir.accent}
              strokeWidth="1.3"
              opacity={(1 - ph) * 0.45}
            />
          );
        })}

        <g opacity={isleP}>
          <path d={ISLAND} fill={dir.panel} fillOpacity="0.92" stroke={dir.accent} strokeWidth="2.2" strokeLinejoin="round" />
          <path d={CONTOUR} fill="none" stroke={dir.accent2} strokeWidth="1.2" opacity="0.5" />
          <path d={ISLAND} fill="none" stroke={dir.accent} strokeWidth="2.2" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - isleP} />
        </g>
        <text x="228" y="182" textAnchor="middle" fontFamily={FONT.serif} fontSize="22" letterSpacing="0.14em" fill={dir.ivory} opacity={0.85 * isleP}>
          ARUBA
        </text>

        <g opacity={pinP}>
          <path d="M126 178 C118 168 114 161 114 154 a12 12 0 1 1 24 0 c0 7 -4 14 -12 24 z" fill={dir.panel} stroke={dir.danger} strokeWidth="2" />
          <circle cx="126" cy="154" r="4" fill={dir.danger} />
        </g>
        <text x="126" y="220" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.03em" fill={dir.accent2} opacity={pinP}>
          ORANJESTAD
        </text>
        <text x="126" y="234" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.ivory} opacity={0.9 * pinP}>
          HOTEL · 30 MEI 2005
        </text>

        <g transform={`translate(318 ${(218 + Math.sin(frame * 0.12) * 2).toFixed(2)})`} opacity={boatP}>
          <path d="M-16 0 H16 L11 8 H-11 Z" fill={dir.accent2} stroke={dir.ivory} strokeWidth="1.2" />
          <rect x="-5" y="-8" width="10" height="8" fill={dir.panel} stroke={dir.ivory} strokeWidth="1.2" />
          <line x1="0" y1="-8" x2="0" y2="-18" stroke={dir.accent} strokeWidth="1.6" />
          <path d="M0 -18 L10 -14 L0 -11 Z" fill={dir.accent} />
        </g>

        <rect x={scanX - 10} y="65" width="20" height="178" fill={dir.accent} fillOpacity="0.07" />
        <line x1={scanX} y1="65" x2={scanX} y2="243" stroke={dir.accent} strokeOpacity="0.55" strokeWidth="1.6" />
      </g>
      <text x="24" y="260" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.muted}>
        PETA SKEMATIS · ILUSTRASI · BUKAN FOTO
      </text>

      <g opacity={cardA} transform={`translate(0 ${((1 - cardA) * 8).toFixed(2)})`}>
        <rect x="372" y="64" width="248" height="66" fill={dir.ink} stroke={dir.accent} strokeWidth="1.8" />
        <text x="384" y="80" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2}>
          VONIS PERU · FLORES
        </text>
        <text x="384" y="110" fontFamily={FONT.serif} fontSize="26" fill={dir.accent}>
          28 TAHUN
        </text>
        <text x="384" y="124" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>
          PENJARA · STEPHANY FLORES
        </text>
        <rect x="578" y="76" width="28" height="34" fill={dir.panel} stroke={dir.muted} strokeWidth="1.6" />
        {[584, 592, 600].map((x) => (
          <line key={x} x1={x} y1="76" x2={x} y2="110" stroke={dir.muted} strokeWidth="1.8" />
        ))}
      </g>
      {focusPeru ? <rect x="368" y="60" width="256" height="74" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

      <g opacity={cardB} transform={`translate(0 ${((1 - cardB) * 8).toFixed(2)})`}>
        <rect x="372" y="138" width="248" height="66" fill={dir.ink} stroke={dir.accent2} strokeWidth="1.8" />
        <text x="384" y="154" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2}>
          ALABAMA · 2023
        </text>
        <text x="384" y="182" fontFamily={FONT.serif} fontSize="24" fill={dir.accent}>
          MENGAKU
        </text>
        <text x="384" y="197" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>
          SIDANG AS · BUKAN VONIS
        </text>
        <rect x="574" y="166" width="32" height="22" rx="4" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.6" />
        <polygon points="580,188 588,188 580,196" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.4" />
        {[583, 590, 597].map((x) => (
          <circle key={x} cx={x} cy="177" r="1.6" fill={dir.accent2} />
        ))}
      </g>
      {focusAck ? <rect x="368" y="134" width="256" height="74" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

      <g opacity={cardC}>
        <rect x="372" y="212" width="248" height="32" fill={dir.danger} fillOpacity="0.12" stroke={dir.danger} strokeOpacity="0.55" strokeWidth="1.4" />
        <text x="496" y="226" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.02em" fill={dir.danger}>
          TANPA VONIS PEMBUNUHAN
        </text>
        <text x="496" y="239" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>
          STATUS: HILANG · DIDUGA TEWAS
        </text>
      </g>

      <line x1="64" y1="296" x2="576" y2="296" stroke={dir.ivory} strokeOpacity="0.2" strokeWidth="2" />
      {curIdx > 0 ? <line x1="64" y1="296" x2={curX} y2="296" stroke={dir.accent} strokeWidth="2.4" /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 16 + i * 8);
        const x = xs[i] ?? 64;
        const active = i === curIdx;
        const label = STAGE_LABELS[i] ?? chapterShort(m.chapter).toUpperCase();
        const date = m.dateLabel.split(" · ")[0].toUpperCase();
        return (
          <g key={m.chapter} opacity={p}>
            <text x={x} y="282" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={active ? dir.danger : dir.accent2}>
              {cut(date, 18)}
            </text>
            <circle cx={x} cy="296" r={active ? 7 : 5} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.accent} strokeWidth="2" />
            <text x={x} y="316" textAnchor="middle" fontFamily={FONT.mono} fontWeight={active ? 700 : 500} fontSize="10" fill={active ? dir.ivory : dir.muted}>
              {cut(label, 16)}
            </text>
          </g>
        );
      })}
      <text x="320" y="340" textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize="11" fill={dir.ivory}>
        {caption}
      </text>
    </Shell>
  );
}
