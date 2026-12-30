import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

const ROUTE: ReadonlyArray<readonly [number, number]> = [
  [136, 232],
  [136, 198],
  [204, 198],
  [204, 138],
];

function along(u: number) {
  const segs = ROUTE.slice(1).map((p, i) => ({
    a: ROUTE[i],
    b: p,
    len: Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]),
  }));
  const total = segs.reduce((s, x) => s + x.len, 0);
  let d = Math.max(0, Math.min(1, u)) * total;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (d <= s.len || i === segs.length - 1) {
      const k = s.len === 0 ? 0 : Math.min(1, d / s.len);
      return { x: s.a[0] + (s.b[0] - s.a[0]) * k, y: s.a[1] + (s.b[1] - s.a[1]) * k };
    }
    d -= s.len;
  }
  const last = ROUTE[ROUTE.length - 1];
  return { x: last[0], y: last[1] };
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
        <rect x="8" y="8" width="624" height="344" fill="none" stroke={dir.accent} strokeOpacity={0.22 * p} />
        <text x="20" y="24" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent} opacity={p}>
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
  const pop = (f: number) =>
    Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-")
    ? Math.min(ms.length - 1, Math.max(0, Number(chapter.id.slice(4)) - 1))
    : chapter.kind === "verdict" || chapter.kind === "aftermath"
      ? ms.length - 1
      : 0;
  const xs = ms.map((_, i) => 70 + i * (500 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 70;

  const planP = interpolate(frame, [at + 2, at + 28], [0, 1], clamp);
  const routeP = interpolate(frame, [at + 22, Math.max(at + 28, Math.min(at + 78, dur - 32))], [0, 1], clamp);
  const dot = along(routeP);
  const tvPulse = 0.5 + 0.5 * Math.sin(t * 0.11);
  const cardA = pop(at + 24);
  const cardB = pop(at + 40);
  const focus1996 = curIdx === 2;
  const focus2025 = curIdx === 4 || chapter.kind === "verdict" || chapter.kind === "aftermath";
  const glow = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.14));

  const caption = cut(chapter.lines[0] ?? chapter.headline, 104);

  return (
    <Shell
      title="MENENDEZ · RUMAH BEVERLY HILLS"
      tag={cut(`${chapterShort(chapter.chapter).toUpperCase()} · ILUSTRASI`, 36)}
      headline={cut(chapter.headline, 40)}
      highlight={cut(chapter.highlight.join(" · ").toUpperCase(), 26)}
      dir={dir}
      w={w}
      h={h}
      at={at}
    >
      <g opacity={planP} transform={`translate(${((1 - planP) * -8).toFixed(2)} 0)`}>
        <rect x="30" y="76" width="284" height="160" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="2.2" />
        <line x1="172" y1="76" x2="172" y2="236" stroke={dir.muted} strokeWidth="1.6" />
        <line x1="30" y1="164" x2="172" y2="164" stroke={dir.muted} strokeWidth="1.6" />
        <line x1="100" y1="164" x2="100" y2="236" stroke={dir.muted} strokeWidth="1.6" />
        <line x1="172" y1="154" x2="314" y2="154" stroke={dir.muted} strokeWidth="1.6" />

        <rect
          x="173"
          y="77"
          width="140"
          height="76"
          fill={dir.danger}
          fillOpacity={0.08 + 0.07 * tvPulse}
          stroke={dir.danger}
          strokeOpacity={0.55 + 0.4 * tvPulse}
          strokeWidth="1.8"
        />
        <rect x="219" y="84" width="48" height="24" rx="2" fill={dir.panel} stroke={dir.ivory} strokeWidth="1.6" />
        <line x1="233" y1="108" x2="253" y2="108" stroke={dir.ivory} strokeWidth="1.6" />
        <line x1="243" y1="108" x2="243" y2="113" stroke={dir.ivory} strokeWidth="1.4" />
        <text x="243" y="127" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={dir.ivory}>
          RUANG TV
        </text>
        <text x="243" y="143" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>
          20 AGU 1989
        </text>

        <text x="101" y="99" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.accent}>
          RUANG TAMU
        </text>
        <rect x="52" y="122" width="54" height="20" rx="3" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.6" />
        <text x="79" y="136" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.accent2}>
          911
        </text>
        {[0, 1, 2].map((i) => {
          const ph = ((t + i * 20) % 60) / 60;
          return (
            <path
              key={i}
              d={`M${110 + ph * 12} ${123 - ph * 5} Q${118 + ph * 12} 132 ${110 + ph * 12} ${141 + ph * 5}`}
              fill="none"
              stroke={dir.danger}
              strokeWidth="2"
              opacity={(1 - ph) * 0.85}
            />
          );
        })}

        <text x="65" y="204" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>
          KAMAR
        </text>
        <text x="136" y="187" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.muted}>
          TERAS
        </text>
        <line x1="126" y1="236" x2="146" y2="236" stroke={dir.accent2} strokeWidth="3" />
        <text x="136" y="251" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent2}>
          PINTU DEPAN
        </text>

        <text x="243" y="201" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.muted}>
          DAPUR
        </text>

        <path
          d={`M${ROUTE.map((p) => `${p[0]} ${p[1]}`).join(" L")}`}
          fill="none"
          stroke={dir.accent2}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - routeP}
        />
        {routeP > 0 ? (
          <g>
            <circle cx={dot.x} cy={dot.y} r="8" fill={dir.danger} fillOpacity="0.2" />
            <circle cx={dot.x} cy={dot.y} r="3.4" fill={dir.danger} />
          </g>
        ) : null}
      </g>
      <text x="30" y="263" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.muted}>
        ILUSTRASI · DENAH SKEMATIS
      </text>

      <text x="336" y="80" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={dir.muted}>
        {cut("SIDANG PERTAMA 1990–1993 · JURI BUNTU", 38)}
      </text>

      <g opacity={cardA} transform={`translate(0 ${((1 - cardA) * 8).toFixed(2)})`}>
        <rect x="336" y="86" width="276" height="64" fill={dir.ink} stroke={dir.accent} strokeWidth="1.8" />
        <text x="350" y="124" fontFamily={FONT.serif} fontSize="25" fill={dir.accent}>
          1996
        </text>
        <line x1="414" y1="94" x2="414" y2="142" stroke={dir.muted} strokeOpacity="0.4" strokeWidth="1.2" />
        <text x="426" y="108" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={dir.ivory}>
          SEUMUR HIDUP
        </text>
        <text x="426" y="125" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.danger}>
          TANPA PAROLE
        </text>
        <text x="426" y="141" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>
          VONIS KEDUA
        </text>
        <path d="M578 116 V108 a10 10 0 0 1 20 0 V116" fill="none" stroke={dir.muted} strokeWidth="2.4" />
        <rect x="574" y="116" width="28" height="20" rx="2" fill={dir.panel} stroke={dir.muted} strokeWidth="2" />
        <line x1="588" y1="122" x2="588" y2="130" stroke={dir.muted} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {focus1996 ? (
        <rect x="332" y="82" width="284" height="72" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} />
      ) : null}

      <text x="474" y="160" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2} opacity={cardB}>
        RESENTENCING · MEI 2025
      </text>

      <g opacity={cardB} transform={`translate(0 ${((1 - cardB) * 8).toFixed(2)})`}>
        <rect x="336" y="166" width="276" height="76" fill={dir.ink} stroke={dir.accent2} strokeWidth="1.8" />
        <text x="350" y="198" fontFamily={FONT.serif} fontSize="20" fill={dir.accent}>
          MEI 2025
        </text>
        <line x1="448" y1="174" x2="448" y2="234" stroke={dir.muted} strokeOpacity="0.4" strokeWidth="1.2" />
        <text x="458" y="186" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>
          50 TH–SEUMUR HIDUP
        </text>
        <text x="458" y="202" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.accent}>
          PAROLE TERBUKA
        </text>
        <text x="458" y="218" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>
          BUKAN BEBAS OTOMATIS
        </text>
        <text x="458" y="233" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>
          MASIH DALAM TAHANAN
        </text>
        <line x1="586" y1="186" x2="586" y2="216" stroke={dir.muted} strokeWidth="2.2" />
        <line x1="606" y1="186" x2="606" y2="216" stroke={dir.muted} strokeWidth="2.2" />
        <line x1="586" y1="186" x2="606" y2="186" stroke={dir.muted} strokeWidth="2.2" />
        <line x1="586" y1="214" x2="606" y2="198" stroke={dir.accent} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {focus2025 ? (
        <rect x="332" y="162" width="284" height="84" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} />
      ) : null}

      <text x="336" y="256" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={dir.muted}>
        {cut("BUKTI: REKAMAN 911 · PUTUSAN RESENTENCING", 40)}
      </text>

      <line x1="70" y1="296" x2="570" y2="296" stroke={dir.ivory} strokeOpacity="0.2" strokeWidth="2" />
      {curIdx > 0 ? <line x1="70" y1="296" x2={curX} y2="296" stroke={dir.accent} strokeWidth="2.4" /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 16 + i * 8);
        const x = xs[i] ?? 70;
        const active = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            <text x={x} y="282" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={active ? dir.danger : dir.accent2}>
              {cut(m.dateLabel.toUpperCase(), 18)}
            </text>
            <circle cx={x} cy="296" r={active ? 7 : 5} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.accent} strokeWidth="2" />
            <text x={x} y="316" textAnchor="middle" fontFamily={FONT.mono} fontWeight={active ? 700 : 500} fontSize="10" fill={active ? dir.ivory : dir.muted}>
              {cut(chapterShort(m.chapter).toUpperCase(), 20)}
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
