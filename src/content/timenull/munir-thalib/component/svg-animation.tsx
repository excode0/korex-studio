import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

type Pt = readonly [number, number];
const ROUTE: ReadonlyArray<Pt> = [
  [62, 198],
  [190, 154],
  [334, 96],
];

function along(pts: ReadonlyArray<Pt>, u: number) {
  const segs = pts.slice(1).map((p, i) => ({
    a: pts[i],
    b: p,
    len: Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]),
  }));
  const total = segs.reduce((s, x) => s + x.len, 0);
  let d = Math.max(0, Math.min(1, u)) * total;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (d <= s.len || i === segs.length - 1) {
      const k = s.len === 0 ? 0 : Math.min(1, d / s.len);
      return {
        x: s.a[0] + (s.b[0] - s.a[0]) * k,
        y: s.a[1] + (s.b[1] - s.a[1]) * k,
        a: (Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]) * 180) / Math.PI,
      };
    }
    d -= s.len;
  }
  const last = pts[pts.length - 1];
  return { x: last[0], y: last[1], a: 0 };
}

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
        <line x1="20" y1="56" x2="620" y2="56" stroke={dir.accent} strokeOpacity={0.28 * p} strokeWidth="1.2" strokeDasharray="2 5" />
        <text x="20" y="24" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent} opacity={p}>
          {title}
        </text>
        <text x="620" y="24" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted} opacity={p}>
          {tag}
        </text>
        <text x="20" y="45" fontFamily={FONT.display} fontWeight="800" fontSize="15" letterSpacing="0.01em" fill={dir.ivory} opacity={p}>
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
  const pop = (f: number) =>
    Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const ms = (c.premiumChapters ?? c.milestones).slice(0, 6);
  const curIdx = chapter.id.startsWith("bab-")
    ? Math.min(ms.length - 1, Math.max(0, Number(chapter.id.slice(4)) - 1))
    : chapter.kind === "verdict" || chapter.kind === "aftermath"
      ? ms.length - 1
      : 0;
  const xs = ms.map((_, i) => 60 + i * (520 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 60;

  const planeU = interpolate(frame, [at + 14, Math.max(at + 60, dur - 36)], [0, 1], clamp);
  const pos = along(ROUTE, planeU);
  const coffee = along(ROUTE, 0.6);
  const coffeeP = pop(at + 26);
  const cardEv = pop(at + 22);
  const cardLaw = pop(at + 38);
  const focusEv = curIdx === 1;
  const focusLaw = curIdx >= 3 || chapter.kind === "verdict" || chapter.kind === "aftermath";
  const glow = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.14));

  const caption = cut(chapter.lines[0] ?? chapter.headline, 104);
  const routeD = `M${ROUTE.map((p) => `${p[0]} ${p[1]}`).join(" L")}`;

  return (
    <Shell
      title="MUNIR · GARUDA GA-974"
      tag={cut(`${chapterShort(chapter.chapter).toUpperCase()} · ILUSTRASI`, 38)}
      headline={cut(chapter.headline, 40)}
      highlight={cut(chapter.highlight.join(" · ").toUpperCase(), 26)}
      dir={dir}
      w={w}
      h={h}
      at={at}
    >
      <line x1="30" y1="96" x2="350" y2="96" stroke={dir.accent2} strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 6" />
      <line x1="30" y1="146" x2="350" y2="146" stroke={dir.muted} strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 6" />
      <line x1="30" y1="196" x2="350" y2="196" stroke={dir.muted} strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 6" />
      <text x="30" y="88" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.accent2}>
        30.000 KAKI
      </text>

      <path d={routeD} fill="none" stroke={dir.accent} strokeWidth="1.6" strokeDasharray="5 7" strokeDashoffset={-frame * 0.6} opacity="0.4" />
      <path d={routeD} fill="none" stroke={dir.accent2} strokeWidth="1.2" opacity="0.55" />

      <g opacity={pop(at + 10)}>
        <circle cx="62" cy="198" r="4.5" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="2" />
        <text x="54" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.muted}>
          7 SEP 2004
        </text>
        <text x="54" y="184" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.04em" fill={dir.accent2}>
          JAKARTA
        </text>
      </g>
      <g opacity={pop(at + 18)}>
        <circle cx="190" cy="154" r="4" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="2" />
        <text x="190" y="171" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.accent2}>
          SINGAPURA
        </text>
      </g>
      <g opacity={pop(at + 26)}>
        <circle cx="334" cy="96" r="4.5" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="2" />
        <text x="348" y="84" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.04em" fill={dir.accent2}>
          AMSTERDAM
        </text>
      </g>

      <text x="30" y="216" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted}>
        SAMUDRA HINDIA
      </text>
      <path d="M28 228 q16 -7 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke={dir.accent} strokeWidth="1.2" opacity="0.3" />
      <path d="M44 234 q16 -6 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke={dir.muted} strokeWidth="1" opacity="0.25" />

      <g opacity={coffeeP}>
        <circle cx={coffee.x} cy={coffee.y} r={7 + ((t * 0.5) % 18)} fill="none" stroke={dir.danger} strokeWidth="1.4" opacity={Math.max(0, 0.7 - ((t * 0.5) % 18) / 26)} />
        <path d={`M${coffee.x - 7} ${coffee.y - 16} H${coffee.x + 7} L${coffee.x + 5} ${coffee.y - 7} Q${coffee.x} ${coffee.y - 4} ${coffee.x - 5} ${coffee.y - 7} Z`} fill={dir.panel} stroke={dir.accent} strokeWidth="1.4" />
        <text x={coffee.x} y={coffee.y - 26} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.accent}>
          KOPI DI KABIN
        </text>
      </g>

      <g transform={`translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) rotate(${pos.a.toFixed(1)})`} opacity={pop(at + 8)}>
        <path d="M-24 0 Q-18 -5 4 -5 L22 -4 L32 0 L22 4 L4 5 Q-18 5 -24 0 Z" fill={dir.ivory} stroke={dir.accent2} strokeWidth="1.2" />
        <path d="M-2 -3 L10 -22 L18 -22 L10 -3 Z" fill={dir.accent} stroke={dir.accent2} strokeWidth="1" />
        <path d="M-2 3 L10 22 L18 22 L10 3 Z" fill={dir.accent} stroke={dir.accent2} strokeWidth="1" />
        <path d="M-24 0 L-18 -11 L-11 -11 L-17 0 Z" fill={dir.accent} stroke={dir.accent2} strokeWidth="1" />
        <circle cx="18" cy="-2" r="1.2" fill={dir.inkDeep} />
      </g>

      <text x="24" y="250" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={dir.muted}>
        {cut("RUTE: JAKARTA – SINGAPURA – AMSTERDAM", 42)}
      </text>
      <text x="24" y="263" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted} opacity="0.8">
        ILUSTRASI · DIAGRAM RUTE
      </text>

      <g opacity={cardEv} transform={`translate(0 ${((1 - cardEv) * 8).toFixed(2)})`}>
        <rect x="372" y="64" width="248" height="86" fill={dir.ink} stroke={dir.accent} strokeWidth="1.8" />
        <ellipse cx="405" cy="135" rx="30" ry="5" fill="none" stroke={dir.muted} strokeWidth="1.2" opacity="0.7" />
        <path d="M378 98 H432 L425 126 Q405 137 385 126 Z" fill={dir.panel} stroke={dir.ivory} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M432 104 C446 104 446 121 430 119" fill="none" stroke={dir.ivory} strokeWidth="1.8" />
        <ellipse cx="405" cy="100" rx="25" ry="4.5" fill={dir.accent2} fillOpacity="0.6" />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${392 + i * 13} 92 q${Math.sin(frame * 0.18 + i) * 4} -6 0 -12 q${-Math.sin(frame * 0.18 + i) * 4} -6 0 -11`}
            fill="none"
            stroke={dir.muted}
            strokeWidth="1.4"
            opacity="0.55"
          />
        ))}
        <text x="452" y="86" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.02em" fill={dir.ivory}>
          CANGKIR KOPI DI KABIN
        </text>
        <text x="452" y="113" fontFamily={FONT.serif} fontSize="24" fill={dir.accent2}>
          ARSENIK
        </text>
        <text x="452" y="130" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.muted}>
          AUTOPSI DI AMSTERDAM
        </text>
        <text x="452" y="144" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent}>
          SEP 2004
        </text>
      </g>
      {focusEv ? <rect x="368" y="60" width="256" height="94" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

      <g opacity={cardLaw} transform={`translate(0 ${((1 - cardLaw) * 8).toFixed(2)})`}>
        <rect x="372" y="158" width="248" height="78" fill={dir.ink} stroke={dir.accent2} strokeWidth="1.8" />
        <text x="384" y="173" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>
          HASIL HUKUM
        </text>
        <line x1="494" y1="179" x2="494" y2="207" stroke={dir.muted} strokeOpacity="0.4" strokeWidth="1.2" />
        <text x="434" y="190" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>
          POLLYCARPUS
        </text>
        <text x="434" y="204" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.accent2}>
          DIVONIS
        </text>
        <text x="554" y="190" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>
          MUCHDI PR.
        </text>
        <text x="554" y="204" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.muted}>
          DIBEBASKAN
        </text>
        <rect x="380" y="212" width="232" height="20" fill={dir.danger} fillOpacity="0.12" stroke={dir.danger} strokeOpacity="0.55" strokeWidth="1.2" />
        <text x="496" y="226" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.01em" fill={dir.danger}>
          PEMESAN: TIDAK ADA VONIS INKRAH
        </text>
      </g>
      {focusLaw ? <rect x="368" y="154" width="256" height="86" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

      <line x1="60" y1="296" x2="580" y2="296" stroke={dir.ivory} strokeOpacity="0.2" strokeWidth="2" />
      {curIdx > 0 ? <line x1="60" y1="296" x2={curX} y2="296" stroke={dir.accent} strokeWidth="2.4" /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 16 + i * 7);
        const x = xs[i] ?? 60;
        const active = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            <text x={x} y="282" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={active ? dir.danger : dir.accent2}>
              {cut(m.dateLabel.toUpperCase(), 16)}
            </text>
            <circle cx={x} cy="296" r={active ? 7 : 5} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.accent} strokeWidth="2" />
            <text x={x} y="316" textAnchor="middle" fontFamily={FONT.mono} fontWeight={active ? 700 : 500} fontSize="10" fill={active ? dir.ivory : dir.muted}>
              {cut(chapterShort(m.chapter).toUpperCase(), 16)}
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
