import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();

const STAGE_LABELS = ["SUBUH ITU", "SINGAPURA", "DUA TAHUN GELAP", "VONIS 2 TAHUN", "PEMESAN?"];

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
        <line x1="20" y1="12" x2="20" y2="34" stroke={dir.accent2} strokeOpacity={0.8 * p} strokeWidth="2.4" />
        <text x="30" y="24" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent} opacity={p}>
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

  const streetP = interpolate(frame, [at + 2, at + 28], [0, 1], clamp);
  const cardV = pop(at + 18);
  const cardCmp = pop(at + 34);
  const stripP = pop(at + 50);
  const bikeU = interpolate(frame, [at + 40, at + 132], [0, 1], clamp);
  const barP = interpolate(frame, [at + 30, at + 74], [0, 1], clamp);
  const rec = Math.sin(t * 0.3) > 0 ? 1 : 0.25;
  const focusVerdict = curIdx === 3 || chapter.kind === "verdict";
  const focusPemesan = curIdx === 4 || chapter.kind === "aftermath" || chapter.kind === "verdict";
  const glow = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.14));
  const caption = cut(chapter.lines[0] ?? chapter.headline, 104);

  const bikes = [
    { x: 100 + 320 * bikeU, y: 204 },
    { x: 66 + 320 * bikeU, y: 218 },
  ];

  return (
    <Shell
      title="NOVEL BASWEDAN · KELAPA GADING"
      tag={cut(`${chapterShort(chapter.chapter).toUpperCase()} · ILUSTRASI`, 36)}
      headline={cut(chapter.headline, 40)}
      highlight={cut(chapter.highlight.join(" · ").toUpperCase(), 26)}
      dir={dir}
      w={w}
      h={h}
      at={at}
    >
      <defs>
        <clipPath id="korex-novel-street">
          <rect x="21" y="65" width="338" height="178" rx="3" />
        </clipPath>
      </defs>

      <rect x="20" y="64" width="340" height="180" rx="4" fill={dir.inkDeep} stroke={dir.muted} strokeOpacity="0.35" strokeWidth="1.4" />

      <g clipPath="url(#korex-novel-street)" opacity={streetP}>
        <rect x="24" y="98" width="38" height="86" fill={dir.panel} fillOpacity="0.75" />
        <rect x="270" y="94" width="34" height="90" fill={dir.panel} fillOpacity="0.75" />
        <rect x="306" y="110" width="34" height="74" fill={dir.panel} fillOpacity="0.75" />
        {[276, 288, 312, 324].map((x, i) => (
          <rect key={x} x={x} y={104 + (i % 2) * 14} width="8" height="8" fill={dir.accent} fillOpacity="0.3" />
        ))}

        <rect x="21" y="186" width="338" height="58" fill={dir.ink} fillOpacity="0.85" />
        <line x1="22" y1="184" x2="358" y2="184" stroke={dir.muted} strokeOpacity="0.55" strokeWidth="1.4" />
        <line x1="24" y1="214" x2="356" y2="214" stroke={dir.muted} strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="18 12" />

        <rect x="32" y="72" width="100" height="46" rx="3" fill={dir.panel} stroke={dir.accent} strokeWidth="1.8" />
        <text x="82" y="104" textAnchor="middle" fontFamily={FONT.serif} fontSize="26" fill={dir.accent}>
          05.45
        </text>
        <text x="32" y="134" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent2}>
          11 APRIL 2017
        </text>

        <rect x="172" y="148" width="68" height="36" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.8" />
        <path d="M176 148 Q206 106 236 148 Z" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="206" y1="118" x2="206" y2="102" stroke={dir.accent2} strokeWidth="1.6" />
        <circle cx="206" cy="100" r="3.4" fill="none" stroke={dir.accent} strokeWidth="1.4" />
        <rect x="244" y="114" width="10" height="70" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.6" />
        <polygon points="242,114 249,102 256,114" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.6" />
        <rect x="198" y="164" width="16" height="20" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1.2" />
        <text x="206" y="90" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.03em" fill={dir.accent2}>
          MASJID AL-IHSAN
        </text>

        {[0, 1].map((i) => {
          const ph = ((t + i * 32) % 64) / 64;
          return (
            <circle key={i} cx="66" cy="162" r={12 + ph * 34} fill="none" stroke={dir.danger} strokeWidth="1.5" opacity={(1 - ph) * 0.55} />
          );
        })}
        <path d="M66 184 C58 175 54 169 54 162 a12 12 0 1 1 24 0 c0 7 -4 13 -12 22 z" fill={dir.panel} stroke={dir.danger} strokeWidth="2" />
        <circle cx="66" cy="162" r="4" fill={dir.danger} />
        <text x="84" y="158" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>
          NOVEL BASWEDAN
        </text>
        <text x="84" y="171" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.muted}>
          PENYIDIK KPK
        </text>

        <line x1="342" y1="80" x2="318" y2="80" stroke={dir.muted} strokeWidth="2.4" />
        <rect x="294" y="73" width="26" height="14" rx="2" fill={dir.panel} stroke={dir.accent} strokeWidth="1.6" />
        <circle cx="292" cy="80" r="3" fill={dir.accent2} />
        <polygon points="292,82 248,184 344,184" fill={dir.accent} fillOpacity="0.05" />
        <line x1="292" y1="84" x2="248" y2="184" stroke={dir.accent} strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 6" />
        <line x1="292" y1="84" x2="344" y2="184" stroke={dir.accent} strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 6" />
        <circle cx="334" cy="80" r="2.5" fill={dir.danger} opacity={rec} />
        <text x="340" y="98" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent}>
          CCTV
        </text>

        {bikes.map((b, i) => (
          <g key={i} transform={`translate(${b.x.toFixed(1)} ${(b.y + Math.sin(frame * 0.4 + i * 1.7) * 0.7).toFixed(1)})`}>
            <circle cx="-13" cy="8" r="6" fill="none" stroke={dir.ivory} strokeWidth="2" />
            <circle cx="13" cy="8" r="6" fill="none" stroke={dir.ivory} strokeWidth="2" />
            <path d="M-13 8 L-4 -4 H8 L13 8 M-4 -4 L4 8" fill="none" stroke={dir.accent} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8 -4 L12 -12" fill="none" stroke={dir.accent} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="2" cy="-14" r="5" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.8" />
            <path d="M-2 -8 Q6 -8 9 0" fill="none" stroke={dir.ivory} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ))}
        <text x="352" y="237" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={dir.accent2}>
          DUA ORANG BERMOTOR · KABUR
        </text>
      </g>
      <text x="24" y="260" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.muted}>
        ILUSTRASI · REKONSTRUKSI SKEMATIS
      </text>

      <g opacity={cardV} transform={`translate(0 ${((1 - cardV) * 8).toFixed(2)})`}>
        <rect x="372" y="64" width="248" height="82" fill={dir.ink} stroke={dir.accent} strokeWidth="1.8" />
        <text x="384" y="80" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2}>
          VONIS · PN JAKARTA UTARA
        </text>
        <text x="384" y="118" fontFamily={FONT.serif} fontSize="30" fill={dir.accent}>
          2 TAHUN
        </text>
        <text x="384" y="136" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>
          RONNY BUGIS · RAHMAT KADIR
        </text>
      </g>
      {focusVerdict ? <rect x="368" y="60" width="256" height="90" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

      <g opacity={cardCmp} transform={`translate(0 ${((1 - cardCmp) * 8).toFixed(2)})`}>
        <rect x="372" y="154" width="248" height="74" fill={dir.ink} stroke={dir.accent2} strokeWidth="1.8" />
        <text x="384" y="168" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.accent2}>
          TUNTUTAN JAKSA vs VONIS
        </text>
        <text x="384" y="184" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.muted}>
          TUNTUTAN
        </text>
        <rect x="460" y="176" width={56 * barP} height="8" fill={dir.muted} />
        <text x="522" y="184" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.muted}>
          1 TH
        </text>
        <text x="384" y="201" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>
          VONIS
        </text>
        <rect x="460" y="191" width={112 * barP} height="10" fill={dir.danger} />
        <text x="578" y="201" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.danger}>
          2 TH
        </text>
        <text x="384" y="219" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>
          DINILAI TIDAK SEBANDING
        </text>
      </g>
      {focusVerdict ? <rect x="368" y="150" width="256" height="82" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow * 0.6} /> : null}

      <g opacity={stripP}>
        <rect x="372" y="236" width="248" height="26" fill={dir.danger} fillOpacity="0.08" stroke={dir.danger} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x="496" y="253" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.01em" fill={dir.danger}>
          PEMESAN? TIDAK PERNAH MASUK BERKAS
        </text>
      </g>
      {focusPemesan ? <rect x="368" y="232" width="256" height="34" fill="none" stroke={dir.danger} strokeWidth="2" opacity={glow} /> : null}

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
