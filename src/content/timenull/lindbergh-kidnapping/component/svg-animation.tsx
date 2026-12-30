import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const STAGES = [
  { date: "1 MAR 1932", label: "KAMAR" },
  { date: "2 APR 1932", label: "TEBUSAN" },
  { date: "12 MEI 1932", label: "HUTAN" },
  { date: "SEP 1934", label: "GARASI" },
  { date: "FEB 1935", label: "VONIS MATI" },
  { date: "3 APR 1936", label: "EKSEKUSI" },
];

const NOTES = [
  "1 Maret 1932: kamar bayi Lindbergh di Hopewell ditemukan kosong; surat menuntut US$50.000",
  "2 April 1932: US$50.000 diserahkan di St. Raymond, Bronx; penerima tebusan kabur",
  "12 Mei 1932: jasad bayi ditemukan di hutan dekat Hopewell; kasus menjadi pembunuhan",
  "September 1934: sertifikat emas tebusan terungkap; polisi menggeledah garasi Hauptmann",
  "Februari 1935: sidang Flemington; juri memvonis Hauptmann bersalah, hukuman mati",
  "3 April 1936: Hauptmann dieksekusi di penjara New Jersey; kasus tertutup secara hukum",
];

function stageOf(chapter: { id: string; kind: string }) {
  if (chapter.kind === "verdict") return 4;
  if (chapter.kind === "aftermath") return 5;
  const n = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) : 0;
  return Math.min(5, Math.max(0, n - 1));
}

function RoutePin({ dir, x, kind, o }: { dir: ArtDirection; x: number; kind: "house" | "grave" | "garage"; o: number }) {
  return (
    <g opacity={o} transform={`translate(${x} 204)`}>
      {kind === "house" ? (
        <>
          <path d="M-11 -2 L0 -12 L11 -2" fill="none" stroke={dir.accent} strokeWidth={1.6} strokeLinejoin="round" />
          <rect x={-8} y={-2} width={16} height={12} fill={dir.panel} stroke={dir.accent} strokeWidth={1.6} />
          <rect x={-2.5} y={3} width={5} height={7} fill={dir.accent} fillOpacity={0.45} />
        </>
      ) : null}
      {kind === "grave" ? (
        <>
          <path d="M-8 11 V-1 C-8 -8 8 -8 8 -1 V11" fill={dir.panel} stroke={dir.accent2} strokeWidth={1.6} />
          <line x1="-12" y1="12" x2="12" y2="12" stroke={dir.accent2} strokeWidth={1.8} />
          <line x1="0" y1="-4" x2="0" y2="6" stroke={dir.accent2} strokeWidth={1.3} />
          <line x1="-4" y1="0" x2="4" y2="0" stroke={dir.accent2} strokeWidth={1.3} />
        </>
      ) : null}
      {kind === "garage" ? (
        <>
          <rect x={-11} y={-6} width={22} height={17} fill={dir.panel} stroke={dir.accent} strokeWidth={1.6} />
          <line x1="-11" y1="0" x2="11" y2="0" stroke={dir.accent} strokeOpacity={0.55} strokeWidth={1.2} />
          <line x1="-11" y1="5" x2="11" y2="5" stroke={dir.accent} strokeOpacity={0.55} strokeWidth={1.2} />
          <line x1="-7" y1="-11" x2="7" y2="-11" stroke={dir.danger} strokeWidth={2} />
        </>
      ) : null}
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
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const stage = stageOf(chapter);
  const ladderP = interpolate(frame, [at + 6, at + 44], [0, 1], clamp);
  const lit = Math.max(0.12, interpolate(frame, [at, at + 20], [0.15, 0.72], clamp) - interpolate(frame, [at + 42, at + 68], [0, 0.58], clamp));
  const cribO = 1 - interpolate(frame, [at + 36, at + 58], [0, 1], clamp);
  const noteP = pop(at + 32);
  const cardP = pop(at + 8);
  const routeP = interpolate(frame, [at + 24, at + 70], [0, 1], clamp);
  const travel = interpolate(frame, [at + 34, at + 130], [0, 1], clamp);
  const railP = interpolate(frame, [at + 26, at + 84], [0, 1], clamp);
  const railX = 56 + (581 - 56) * (stage / (STAGES.length - 1)) * railP;
  const activePop = pop(at + 26);

  const railA0 = { x: 212, y: 242 };
  const railA1 = { x: 150, y: 198 };
  const railB0 = { x: 228, y: 242 };
  const railB1 = { x: 166, y: 194 };
  const rungs = Array.from({ length: 6 }, (_, i) => {
    const tt = 0.12 + i * 0.152;
    return {
      a: { x: railA0.x + (railA1.x - railA0.x) * tt, y: railA0.y + (railA1.y - railA0.y) * tt },
      b: { x: railB0.x + (railB1.x - railB0.x) * tt, y: railB0.y + (railB1.y - railB0.y) * tt },
      o: Math.min(1, Math.max(0, (ladderP - tt) / 0.08)),
    };
  });

  let caption = NOTES[stage];
  if (chapter.kind === "verdict") caption = "Hauptmann divonis mati (1935); dieksekusi di kursi listrik New Jersey 3 April 1936";
  if (chapter.kind === "aftermath") caption = "Melahirkan Federal Kidnapping Act 1932 ('Lindbergh Law') di AS";

  const stars = [
    { x: 34, y: 106 }, { x: 52, y: 90 }, { x: 100, y: 104 }, { x: 232, y: 96 }, { x: 298, y: 122 }, { x: 44, y: 140 },
  ];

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

          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={1.4} fill={dir.accent} opacity={0.35 + 0.35 * Math.sin(frame * 0.06 + i * 1.7)} />
          ))}
          <circle cx={278} cy={104} r={13} fill={dir.accent} fillOpacity={0.18} stroke={dir.accent} strokeOpacity={0.8} strokeWidth={1.4} />
          <circle cx={283} cy={100} r={5} fill={dir.accent} fillOpacity={0.4} />

          <path d="M16 246 C80 214 150 210 206 228 C250 240 286 238 318 244 L318 252 L16 252 Z" fill={dir.accent2} fillOpacity={0.16} stroke={dir.accent2} strokeOpacity={0.6} strokeWidth={1.4} />
          <line x1="34" y1="238" x2="34" y2="204" stroke={dir.muted} strokeOpacity={0.5} strokeWidth={1.4} />
          <path d="M34 214 L24 200 M34 222 L46 206 M34 210 L42 198" fill="none" stroke={dir.muted} strokeOpacity={0.45} strokeWidth={1.2} />
          <line x1="292" y1="242" x2="292" y2="212" stroke={dir.muted} strokeOpacity={0.5} strokeWidth={1.4} />
          <path d="M292 222 L282 208 M292 230 L302 216" fill="none" stroke={dir.muted} strokeOpacity={0.45} strokeWidth={1.2} />

          <rect x="64" y="166" width="150" height="72" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} />
          <path d="M52 166 L139 108 L226 166 Z" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} strokeLinejoin="round" />
          <rect x="188" y="128" width="11" height="30" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.3} />
          <line x1="64" y1="198" x2="214" y2="198" stroke={dir.ivory} strokeOpacity={0.35} strokeWidth={1.2} />
          <rect x="82" y="208" width="22" height="16" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.75} strokeWidth={1.3} />
          <rect x="180" y="208" width="22" height="16" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.75} strokeWidth={1.3} />
          <rect x="130" y="208" width="22" height="30" fill={dir.accent} fillOpacity={0.1} stroke={dir.ivory} strokeOpacity={0.5} strokeWidth={1.2} />

          <rect x="128" y="170" width="38" height="24" fill={dir.accent} fillOpacity={lit} stroke={dir.accent} strokeWidth={1.8} />
          <line x1="147" y1="170" x2="147" y2="194" stroke={dir.accent} strokeOpacity={0.6} strokeWidth={1} />
          <g opacity={cribO} stroke={dir.inkDeep} strokeWidth={1.2} fill="none">
            <path d="M136 178 V188 H158 V178" />
            <line x1="136" y1="182" x2="158" y2="182" />
            <line x1="141" y1="178" x2="141" y2="188" />
            <line x1="147" y1="178" x2="147" y2="188" />
            <line x1="153" y1="178" x2="153" y2="188" />
          </g>

          <g opacity={Math.min(1, ladderP * 4)} fill="none" stroke={dir.ivory} strokeWidth={1.8} strokeLinecap="round">
            <line x1={railA0.x} y1={railA0.y} x2={railA1.x} y2={railA1.y} strokeDasharray={80} strokeDashoffset={80 * (1 - ladderP)} />
            <line x1={railB0.x} y1={railB0.y} x2={railB1.x} y2={railB1.y} strokeDasharray={80} strokeDashoffset={80 * (1 - ladderP)} />
            {rungs.map((r, i) => (
              <line key={i} x1={r.a.x} y1={r.a.y} x2={r.b.x} y2={r.b.y} opacity={r.o} strokeWidth={1.5} />
            ))}
          </g>

          <line x1="186" y1="191" x2="336" y2="128" stroke={dir.accent} strokeOpacity={0.45} strokeWidth={1.1} strokeDasharray="4 5" opacity={noteP} />
          <g opacity={noteP} transform={`translate(176 189) rotate(8) translate(-176 -189)`}>
            <rect x="164" y="180" width="25" height="18" fill={dir.paper} stroke={dir.danger} strokeWidth={1.3} />
            <line x1="168" y1="186" x2="185" y2="186" stroke={dir.inkDeep} strokeWidth={1.1} />
            <line x1="168" y1="190" x2="181" y2="190" stroke={dir.inkDeep} strokeWidth={1.1} />
            <line x1="168" y1="194" x2="184" y2="194" stroke={dir.inkDeep} strokeWidth={1.1} />
          </g>

          <text x="160" y="264" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>
            RUMAH DI BUKIT HOPEWELL
          </text>

          <g opacity={cardP} transform={`translate(0 ${(1 - cardP) * -10})`}>
            <rect x="336" y="84" width="276" height="82" fill={dir.paper} stroke={dir.accent} strokeWidth={1.2} />
            <rect x="336" y="84" width="5" height="82" fill={dir.danger} />
            <text x="352" y="102" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.13em" fill={dir.danger}>
              SURAT TEBUSAN
            </text>
            <text x="352" y="134" fontFamily={FONT.serif} fontSize="30" fill={dir.inkDeep}>
              US$50.000
            </text>
            <text x="352" y="152" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.05em" fill={dir.inkDeep} opacity={0.75}>
              DITUNTUT DARI JENDELA KAMAR BAYI
            </text>
            <circle cx="580" cy="122" r="17" fill="none" stroke={dir.danger} strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="3 3" />
            <text x="580" y="126" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>
              1932
            </text>
          </g>

          <text x="336" y="182" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.1em" fill={dir.muted}>
            RUTE TEBUSAN — SKEMATIS
          </text>

          <path d="M382 206 H566" fill="none" stroke={dir.accent} strokeOpacity={0.55 * routeP} strokeWidth={2} strokeDasharray="5 6" />

          {[
            { x: 368, kind: "house" as const, label: "HOPEWELL", sub: "1 MAR 1932", o: pop(at + 18) },
            { x: 472, kind: "grave" as const, label: "ST. RAYMOND · BRONX", sub: "2 APR 1932", o: pop(at + 30) },
            { x: 580, kind: "garage" as const, label: "GARASI HAUPTMANN", sub: "SEP 1934", o: pop(at + 42) },
          ].map((n) => (
            <g key={n.kind}>
              <RoutePin dir={dir} x={n.x} kind={n.kind} o={n.o} />
              <text x={n.x} y="234" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.accent} opacity={n.o}>
                {n.label}
              </text>
              <text x={n.x} y="246" textAnchor="middle" fontFamily={FONT.mono} fontSize="9.5" fill={dir.muted} opacity={n.o}>
                {n.sub}
              </text>
            </g>
          ))}

          {travel > 0 && travel < 1 ? (
            <g>
              <circle cx={382 + 184 * travel} cy="206" r={8} fill={dir.danger} fillOpacity={0.2} />
              <circle cx={382 + 184 * travel} cy="206" r={3.6} fill={dir.danger} />
            </g>
          ) : null}

          {chapter.highlight.length > 0 ? (
            <text x="336" y="266" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent}>
              {cut(chapter.highlight.slice(0, 2).join(" · ").toUpperCase(), 30)}
            </text>
          ) : null}

          <line x1="56" y1="298" x2="581" y2="298" stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={2} />
          <line x1="56" y1="298" x2={railX} y2="298" stroke={dir.accent} strokeWidth={2.6} />
          {STAGES.map((s, i) => {
            const x = 56 + i * 105;
            const isCur = i === stage;
            const isPast = i < stage;
            const col = isCur ? dir.danger : isPast ? dir.accent : dir.muted;
            return (
              <g key={s.label} opacity={interpolate(frame, [at + 18 + i * 7, at + 38 + i * 7], [0, 1], clamp)}>
                <text x={x} y="284" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={col}>
                  {s.date}
                </text>
                <circle cx={x} cy="298" r={isCur ? 7 + activePop * 1.5 : 5.5} fill={isCur ? dir.danger : dir.inkDeep} stroke={col} strokeWidth={2.2} />
                <text x={x} y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight={isCur ? 700 : 500} fontSize="10" letterSpacing="0.03em" fill={isCur ? dir.ivory : dir.muted}>
                  {s.label}
                </text>
              </g>
            );
          })}
          <text x="320" y="338" textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize="11" fill={dir.ivory}>
            {cut(caption, 88)}
          </text>
        </g>
      </svg>
    </div>
  );
}
