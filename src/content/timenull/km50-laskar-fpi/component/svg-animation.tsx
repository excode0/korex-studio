import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const STAGES = [
  { date: "7 DES 2020", label: "KM 50", note: "Enam anggota Laskar FPI tewas di KM 50 Tol Jakarta–Cikampek (7 Des 2020)" },
  { date: "JAN 2021", label: "KOMNAS HAM", note: "Temuan Komnas HAM: pelanggaran HAM — kesimpulan final diperdebatkan" },
  { date: "2022", label: "VONIS 2 TAHUN", note: "PN Jakarta Selatan: dua anggota Polda Metro Jaya divonis 2 tahun (2022)" },
];

function stageOf(chapter: { id: string; kind: string }) {
  if (chapter.kind === "verdict") return 2;
  const n = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) : 0;
  if (n === 3) return 1;
  if (n >= 4) return 2;
  return 0;
}

function Car({ dir, x, y, s, o }: { dir: ArtDirection; x: number; y: number; s: number; o: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M-11 -4 L-7 -11 H7 L11 -4" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} strokeLinejoin="round" />
      <rect x={-19} y={-4} width={38} height={12} rx={3} fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} />
      <rect x={-5} y={-9} width={10} height={5} fill={dir.accent} fillOpacity={0.5} />
      <circle cx={-11} cy={9} r={3.4} fill={dir.inkDeep} stroke={dir.ivory} strokeWidth={1.3} />
      <circle cx={11} cy={9} r={3.4} fill={dir.inkDeep} stroke={dir.ivory} strokeWidth={1.3} />
      <rect x={16} y={0} width={3} height={4} fill={dir.accent} />
      <rect x={-19} y={0} width={3} height={4} fill={dir.danger} />
    </g>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  void c;
  void dur;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const fade = interpolate(frame, [at, at + 24], [0, 1], clamp);
  const stage = stageOf(chapter);
  const drive = interpolate(frame, [at, at + 52], [0, 1], clamp);
  const scroll = drive * 2.6;
  const railP = interpolate(frame, [at + 26, at + 84], [0, 1], clamp);
  const railX = 90 + (550 - 90) * (stage / (STAGES.length - 1)) * railP;
  const activePop = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - at - 26), fps, config: { damping: 14, stiffness: 170 } })));

  const carTargets = [
    { x: 172, y: 198, s: 0.84 },
    { x: 222, y: 198, s: 0.84 },
    { x: 272, y: 198, s: 0.84 },
    { x: 158, y: 224, s: 1.02 },
    { x: 222, y: 224, s: 1.02 },
    { x: 286, y: 224, s: 1.02 },
  ];

  const dashes = Array.from({ length: 7 }, (_, i) => {
    const tt = ((i + scroll) % 7) / 7;
    const y = 116 + tt * 122;
    const half = 0.8 + tt * 2.3;
    const len = 4 + tt * 10;
    return { x: 222 - half, y, w: half * 2, len, o: 0.25 + tt * 0.45 };
  });

  const pillars = Array.from({ length: 6 }, (_, i) => {
    const sp = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - at - 38 - i * 6), fps, config: { damping: 16, stiffness: 160 } })));
    const x = 460 + i * 28;
    const hgt = 56 * sp;
    const glow = 0.8 + 0.2 * Math.sin(frame * 0.08 + i * 0.7);
    return { x, hgt, sp, glow };
  });

  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <g opacity={fade}>
          <rect x="1" y="1" width="638" height="358" fill={dir.inkDeep} fillOpacity={0.94} stroke={dir.ivory} strokeOpacity={0.22} strokeWidth={1.2} />

          <text x="22" y="22" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.12em" fill={dir.accent}>
            {cut(chapter.chapter.toUpperCase(), 38)}
          </text>
          <text x="618" y="22" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>
            ILUSTRASI · SKEMATIS
          </text>
          <text x="22" y="50" fontFamily={FONT.serif} fontSize="21" fill={dir.ivory}>
            {cut(chapter.headline, 42)}
          </text>
          <text x="22" y="68" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>
            {cut(chapter.dateLabel.toUpperCase(), 44)}
          </text>

          <path d="M210 116 H234 L416 240 H28 Z" fill={dir.accent} fillOpacity={0.06} stroke={dir.accent2} strokeOpacity={0.7} strokeWidth={1.6} strokeLinejoin="round" />
          {dashes.map((d, i) => (
            <rect key={i} x={d.x} y={d.y} width={d.w} height={d.len} fill={dir.accent} opacity={d.o} />
          ))}

          <line x1="136" y1="150" x2="308" y2="150" stroke={dir.accent} strokeWidth={3} strokeLinecap="round" />
          <line x1="146" y1="150" x2="146" y2="236" stroke={dir.accent} strokeWidth={2.4} />
          <line x1="298" y1="150" x2="298" y2="236" stroke={dir.accent} strokeWidth={2.4} />
          <rect x="176" y="118" width="92" height="30" rx={3} fill={dir.inkDeep} stroke={dir.accent} strokeWidth={1.8} />
          <text x="222" y="139" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" letterSpacing="0.06em" fill={dir.accent}>
            KM 50
          </text>

          {carTargets.map((ct, i) => {
            const d = at + 12 + i * 7;
            const raw = interpolate(frame, [d, d + 26], [0, 1], clamp);
            const e = 1 - Math.pow(1 - raw, 3);
            const x = 222 + (ct.x - 222) * e;
            const y = 116 + (ct.y - 116) * e;
            const s = 0.35 + (ct.s - 0.35) * e;
            const o = raw <= 0 ? 0 : Math.min(1, raw * 2.4);
            return <Car key={i} dir={dir} x={x} y={y} s={s} o={o} />;
          })}

          <text x="222" y="258" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>
            TOL JAKARTA–CIKAMPEK
          </text>

          <text x="536" y="94" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.12em" fill={dir.accent2}>
            ENAM ANGGOTA
          </text>
          <text x="536" y="108" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted}>
            LASKAR FPI
          </text>
          <text x="536" y="166" textAnchor="middle" fontFamily={FONT.serif} fontSize="34" fill={dir.danger} opacity={Math.min(1, pillars.reduce((a, p) => a + p.sp, 0) / 6 + 0.2)}>
            6
          </text>
          <line x1="450" y1="236" x2="616" y2="236" stroke={dir.ivory} strokeOpacity={0.25} strokeWidth={1.4} />
          {pillars.map((p, i) => (
            <g key={i} opacity={p.sp}>
              <rect x={p.x} y={236 - p.hgt} width="12" height={p.hgt} fill={dir.accent2} fillOpacity={0.45 * p.glow} stroke={dir.accent} strokeWidth={1.4} />
              <circle cx={p.x + 6} cy={236 - p.hgt} r={4.2} fill={dir.danger} opacity={p.glow} />
              <text x={p.x + 6} y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>
                {i + 1}
              </text>
            </g>
          ))}

          {chapter.highlight.length > 0 ? (
            <text x="618" y="262" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent}>
              {cut(chapter.highlight.slice(0, 2).join(" · ").toUpperCase(), 30)}
            </text>
          ) : null}

          <line x1="90" y1="298" x2="550" y2="298" stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={2} />
          <line x1="90" y1="298" x2={railX} y2="298" stroke={dir.accent} strokeWidth={2.6} />
          {STAGES.map((s, i) => {
            const x = 90 + (550 - 90) * (i / (STAGES.length - 1));
            const isCur = i === stage;
            const isPast = i < stage;
            const col = isCur ? dir.danger : isPast ? dir.accent : dir.muted;
            return (
              <g key={s.label} opacity={interpolate(frame, [at + 18 + i * 8, at + 38 + i * 8], [0, 1], clamp)}>
                <text x={x} y="284" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={col}>
                  {s.date}
                </text>
                <circle cx={x} cy="298" r={isCur ? 7 + activePop * 1.5 : 5.5} fill={isCur ? dir.danger : dir.inkDeep} stroke={col} strokeWidth={2.2} />
                <text x={x} y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight={isCur ? 700 : 500} fontSize="10" letterSpacing="0.05em" fill={isCur ? dir.ivory : dir.muted}>
                  {s.label}
                </text>
              </g>
            );
          })}
          <text x="320" y="338" textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize="11" fill={dir.ivory}>
            {cut(STAGES[stage].note, 78)}
          </text>
        </g>
      </svg>
    </div>
  );
}
