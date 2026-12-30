import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const STAGES = [
  { date: "1 OKT · 22.05", label: "ROUTE 91" },
  { date: "1 OKT · MALAM", label: "91 DETIK" },
  { date: "1 OKT · 23.24", label: "SUITE 32-135" },
  { date: "JAN 2018", label: "LAPORAN" },
  { date: "2017 – KINI", label: "VIVA LAS VEGAS" },
];

const NOTES = [
  "1 Oktober 2017, 22.05: tembakan pertama dari suite lantai 32 ke arah festival Route 91 Harvest",
  "Arah suara dari Mandalay Bay, seberang jalan; gelombang tembakan utama berlangsung sekitar 91 detik",
  "23.24: polisi mendobrak masuk suite 32-135; tersangka ditemukan tewas, diduga bunuh diri",
  "Laporan akhir LVMPD (Januari 2018): otopsi dan penyelidikan ulang; motif resmi tak pernah dipastikan",
  "Viva Las Vegas menjadi respons publik; 60 tewas, 867 terluka; perdebatan senjata dan keamanan berlanjut",
];

function stageOf(chapter: { id: string; kind: string }) {
  if (chapter.kind === "verdict") return 3;
  if (chapter.kind === "aftermath") return 4;
  const n = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) : 0;
  return Math.min(4, Math.max(0, n - 1));
}

function Crowd({ dir, frame, at }: { dir: ArtDirection; frame: number; at: number }) {
  const dots = Array.from({ length: 40 }, (_, i) => {
    const col = i % 10;
    const row = Math.floor(i / 10);
    return {
      x: 256 + col * 17 + (row % 2) * 8,
      y: 224 + row * 8 + Math.sin(frame * 0.14 + i * 1.9) * 1.6,
      o: interpolate(frame, [at + 20 + i * 1.6, at + 36 + i * 1.6], [0, 0.78], clamp),
    };
  });
  return (
    <g>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={2.4} fill={dir.ivory} fillOpacity={d.o} />
      ))}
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
  const towerO = pop(at + 2);
  const prog = interpolate(frame, [at + 10, at + 104], [0, 1], clamp);
  const waveO = interpolate(frame, [at + 8, at + 24], [0, 1], clamp);
  const venueO = interpolate(frame, [at + 18, at + 40], [0, 1], clamp);
  const railP = interpolate(frame, [at + 26, at + 84], [0, 1], clamp);
  const railX = 70 + (570 - 70) * (stage / (STAGES.length - 1)) * railP;
  const activePop = pop(at + 26);

  let caption = NOTES[stage];
  if (chapter.kind === "verdict") caption = "Motif resmi tak pernah dipastikan; laporan akhir LVMPD tidak menyimpulkan motif yang jelas";
  if (chapter.kind === "aftermath") caption = "Viva Las Vegas menjadi respons publik; 60 tewas, 867 terluka; perdebatan senjata dan keamanan berlanjut";

  const bars = Array.from({ length: 91 }, (_, i) => {
    const amp = 0.55 + 0.45 * Math.abs(Math.sin(i * 2.1 + 0.3));
    const h = 5 + 21 * Math.abs(Math.sin(i * 0.73 + 0.4)) * amp;
    return { x: 238 + i * 3.3, h, filled: i / 91 <= prog };
  });

  const cols = [58, 84, 110, 136];
  const rows = [100, 128, 156, 184, 212];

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

          <g opacity={towerO}>
            <line x1="106" y1="88" x2="106" y2="72" stroke={dir.muted} strokeWidth={1.6} />
            <circle cx="106" cy="72" r={3} fill={dir.danger} opacity={0.5 + 0.5 * Math.abs(Math.sin(frame * 0.1))} />
            <rect x="46" y="88" width="120" height="164" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} />
            <line x1="46" y1="94" x2="166" y2="94" stroke={dir.ivory} strokeOpacity={0.35} strokeWidth={1.2} />
            {rows.map((y) =>
              cols.map((x) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={16} height={14} fill={dir.accent} fillOpacity={x === 136 && y === 100 ? 0.95 : 0.13} stroke={dir.accent} strokeOpacity={0.45} strokeWidth={0.8} />
              )),
            )}
            {[0, 1].map((j) => {
              const ph = ((t / 48) + j * 0.5) % 1;
              return (
                <rect key={j} x={136 - ph * 12} y={100 - ph * 10} width={16 + ph * 24} height={14 + ph * 20} rx={2} fill="none" stroke={dir.accent2} strokeWidth={1.4} opacity={(1 - ph) * 0.8 * towerO} />
              );
            })}
            <rect x="133" y="97" width="22" height="20" fill="none" stroke={dir.accent2} strokeWidth={1.8} />
            <line x1="147" y1="100" x2="147" y2="114" stroke={dir.accent2} strokeWidth={1} opacity={0.6} />
          </g>

          <text x="46" y="262" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent} opacity={towerO}>
            MANDALAY BAY
          </text>
          <text x="46" y="274" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.04em" fill={dir.muted} opacity={towerO}>
            SUITE 32-135 · LT 32
          </text>

          <rect x="188" y="88" width="30" height="184" fill={dir.panel} fillOpacity={0.55} stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={1} />
          <line x1="203" y1="93" x2="203" y2="267" stroke={dir.muted} strokeOpacity={0.65} strokeWidth={1.6} strokeDasharray="8 9" strokeDashoffset={-t * 1.5} />
          <text x="203" y="84" textAnchor="middle" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.08em" fill={dir.muted}>
            JALAN
          </text>

          <g opacity={waveO}>
            <line x1="238" y1="141" x2="538" y2="141" stroke={dir.ivory} strokeOpacity={0.22} strokeWidth={1} />
            {bars.map((b, i) => (
              <rect key={i} x={b.x} y={140 - b.h} width={2.1} height={b.h} fill={b.filled ? dir.accent : dir.ivory} fillOpacity={b.filled ? 0.95 : 0.14} />
            ))}
            <line x1={238 + prog * 300} y1="100" x2={238 + prog * 300} y2="136" stroke={dir.accent2} strokeWidth={1.4} opacity={prog > 0 && prog < 1 ? 0.8 : 0} />
            <circle cx={238 + prog * 300} cy="100" r={3} fill={dir.accent2} opacity={prog > 0 && prog < 1 ? 1 : 0} />
            <text x="238" y="162" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.06em" fill={dir.muted}>
              GELOMBANG UTAMA · 91 DETIK · LAPORAN LVMPD
            </text>
            <text x="614" y="134" textAnchor="end" fontFamily={FONT.serif} fontSize="34" fill={dir.accent}>
              {Math.round(prog * 91)}
            </text>
            <text x="614" y="150" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.16em" fill={dir.accent2}>
              DETIK
            </text>
          </g>

          {chapter.highlight.length > 0 ? (
            <text x="612" y="178" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent} opacity={waveO}>
              {cut(chapter.highlight.slice(0, 2).join(" · ").toUpperCase(), 44)}
            </text>
          ) : null}

          <g opacity={interpolate(frame, [at + 12, at + 30], [0, 1], clamp)}>
            <path d="M146 104 Q 330 128 452 200" fill="none" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="5 6" strokeDashoffset={-t * 1.2} />
            <circle cx="452" cy="200" r={4} fill={dir.accent2} />
            <circle cx="452" cy="200" r={9} fill="none" stroke={dir.accent2} strokeWidth={1.2} opacity={0.5 + 0.4 * Math.sin(frame * 0.18)} />
            <line x1="248" y1="105" x2="244" y2="120" stroke={dir.accent2} strokeWidth={1} opacity={0.7} />
            <text x="252" y="100" fontFamily={FONT.mono} fontWeight="700" fontSize="9.5" letterSpacing="0.06em" fill={dir.accent2}>
              SUMBER SUARA — SEBERANG JALAN
            </text>
          </g>

          <g opacity={venueO}>
            <line x1="232" y1="256" x2="606" y2="256" stroke={dir.muted} strokeOpacity={0.4} strokeWidth={1.4} />
            <rect x="240" y="236" width="360" height="20" fill={dir.accent} fillOpacity={0.07} />

            <path d="M430 232 L462 190 L558 190 L590 232 Z" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} strokeLinejoin="round" />
            <line x1="452" y1="190" x2="452" y2="232" stroke={dir.muted} strokeOpacity={0.55} strokeWidth={1.3} />
            <line x1="568" y1="190" x2="568" y2="232" stroke={dir.muted} strokeOpacity={0.55} strokeWidth={1.3} />
            <line x1="446" y1="232" x2="462" y2="190" stroke={dir.ivory} strokeOpacity={0.25} strokeWidth={1} />
            <line x1="574" y1="232" x2="558" y2="190" stroke={dir.ivory} strokeOpacity={0.25} strokeWidth={1} />

            <rect x="448" y="200" width="122" height="18" fill={dir.accent2} />
            <text x="509" y="213" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.inkDeep}>
              ROUTE 91 HARVEST
            </text>

            {[470, 490, 510, 530, 550].map((x, i) => {
              const a = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.12 + i * 1.3));
              return (
                <g key={x}>
                  <circle cx={x} cy="186" r={6.5} fill={dir.accent} fillOpacity={0.14 * a} />
                  <circle cx={x} cy="186" r={2.4} fill={dir.accent} opacity={0.45 + 0.55 * a} />
                </g>
              );
            })}

            <Crowd dir={dir} frame={frame} at={at} />

            <text x="336" y="268" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent}>
              60 TEWAS · 867 TERLUKA
            </text>
            <text x="524" y="268" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>
              ROUTE 91 HARVEST
            </text>
          </g>

          <line x1="70" y1="300" x2="570" y2="300" stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={2} />
          <line x1="70" y1="300" x2={railX} y2="300" stroke={dir.accent} strokeWidth={2.6} />
          {STAGES.map((s, i) => {
            const x = 70 + i * 125;
            const isCur = i === stage;
            const isPast = i < stage;
            const col = isCur ? dir.danger : isPast ? dir.accent : dir.muted;
            return (
              <g key={s.label} opacity={interpolate(frame, [at + 18 + i * 7, at + 38 + i * 7], [0, 1], clamp)}>
                <text x={x} y="286" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={col}>
                  {s.date}
                </text>
                <circle cx={x} cy="300" r={isCur ? 7 + activePop * 1.5 : 5.5} fill={isCur ? dir.danger : dir.inkDeep} stroke={col} strokeWidth={2.2} />
                <text x={x} y="319" textAnchor="middle" fontFamily={FONT.mono} fontWeight={isCur ? 700 : 500} fontSize="10" letterSpacing="0.03em" fill={isCur ? dir.ivory : dir.muted}>
                  {s.label}
                </text>
              </g>
            );
          })}
          <text x="320" y="339" textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize="11" fill={dir.ivory}>
            {cut(caption, 90)}
          </text>
        </g>
      </svg>
    </div>
  );
}
