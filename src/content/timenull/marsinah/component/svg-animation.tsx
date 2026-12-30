import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const STAGES = [
  { date: "AWAL MEI 1993", label: "MOGOK" },
  { date: "3 – 8 MEI 1993", label: "HILANG" },
  { date: "MEI 1993", label: "DITAHAN" },
  { date: "1993", label: "PENGADILAN" },
  { date: "2001", label: "KOMNAS HAM" },
  { date: "10 NOV 2023", label: "PAHLAWAN" },
];

const NOTES = [
  "Awal Mei 1993: Marsinah, buruh PT Catur Putra Surya di Porong, memimpin tuntutan upah dan mogok kerja",
  "3 Mei 1993: Marsinah menghilang; tiga hari kemudian, 8 Mei, jasadnya ditemukan di gubuk Wilangan, Nganjuk",
  "Mei 1993: sembilan pekerja ditahan; dokumen tuntutan 42 buruh menjadi bukti yang mengarah ke perusahaan",
  "Pengadilan membebaskan para tersangka; kasus Marsinah menjadi simbol perjuangan buruh Indonesia",
  "2001: Komnas HAM menyimpulkan pelanggaran HAM berat; hingga kini pelaku intelektual belum dituntut",
  "10 Nov 2023: Penghargaan Yap Thiam Hien; namanya absen dari daftar Pahlawan Nasional 2023",
];

function stageOf(chapter: { id: string; kind: string }) {
  if (chapter.kind === "verdict") return 3;
  if (chapter.kind === "aftermath") return 5;
  const n = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) : 0;
  return Math.min(5, Math.max(0, n - 1));
}

function PicketBoard({ dir, x, y, label, o }: { dir: ArtDirection; x: number; y: number; label: string; o: number }) {
  const w = label.length > 4 ? 52 : 50;
  return (
    <g opacity={o}>
      <line x1={x + 8} y1={y + 20} x2={x + 8} y2={246} stroke={dir.muted} strokeWidth={2.4} />
      <rect x={x} y={y} width={w} height={20} fill={dir.paper} stroke={dir.danger} strokeWidth={1.4} />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.inkDeep}>
        {label}
      </text>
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
  const factoryO = pop(at + 2);
  const routeP = interpolate(frame, [at + 22, at + 64], [0, 1], clamp);
  const travel = interpolate(frame, [at + 30, at + 112], [0, 1], clamp);
  const hutO = pop(at + 40);
  const memO = interpolate(frame, [at + 14, at + 40], [0, 1], clamp);
  const railP = interpolate(frame, [at + 26, at + 84], [0, 1], clamp);
  const railX = 64 + (574 - 64) * (stage / (STAGES.length - 1)) * railP;
  const activePop = pop(at + 26);

  let caption = NOTES[stage];
  if (chapter.kind === "verdict") caption = "Pengadilan membebaskan para tersangka; kasus Marsinah menjadi simbol perjuangan buruh Indonesia";

  const u = travel;
  const dotX = 238 * (1 - u) * (1 - u) + 2 * 315 * u * (1 - u) + 392 * u * u;
  const dotY = 148 * (1 - u) * (1 - u) + 2 * 116 * u * (1 - u) + 148 * u * u;

  const flickX = 1 + 0.08 * Math.sin(frame * 0.3);
  const flickY = 1 + 0.12 * Math.sin(frame * 0.21 + 1);

  const minuteA = t * 0.06;
  const hourA = t * 0.01;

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

          <g opacity={factoryO}>
            <line x1="28" y1="246" x2="180" y2="246" stroke={dir.muted} strokeOpacity={0.5} strokeWidth={1.4} />
            <rect x="148" y="112" width="10" height="36" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.3} />
            {[0, 1, 2, 3].map((i) => {
              const ph = (t * 0.007 + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={153 + Math.sin(ph * 5 + i) * 7}
                  cy={108 - ph * 46}
                  r={3 + ph * 7}
                  fill={dir.muted}
                  opacity={(1 - ph) * 0.45}
                />
              );
            })}
            <rect x="40" y="166" width="128" height="80" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} />
            <path d="M40 166 V142 L72 166 V142 L104 166 V142 L136 166 V142 L168 166 Z" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.6} strokeLinejoin="round" />

            <g>
              <circle cx="70" cy="192" r="14" fill={dir.inkDeep} stroke={dir.accent} strokeWidth={1.6} />
              {[0, 90, 180, 270].map((deg) => (
                <line key={deg} x1="70" y1="180" x2="70" y2="183" stroke={dir.muted} strokeWidth={1.2} transform={`rotate(${deg} 70 192)`} />
              ))}
              <line x1="70" y1="192" x2="70" y2="182" stroke={dir.ivory} strokeWidth={1.6} strokeLinecap="round" transform={`rotate(${(hourA * 180) / Math.PI} 70 192)`} />
              <line x1="70" y1="192" x2="70" y2="179" stroke={dir.accent} strokeWidth={1.3} strokeLinecap="round" transform={`rotate(${(minuteA * 180) / Math.PI} 70 192)`} />
              <circle cx="70" cy="192" r="1.8" fill={dir.accent2} />
            </g>

            <rect x="100" y="178" width="18" height="14" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.75} strokeWidth={1.2} />
            <rect x="126" y="178" width="18" height="14" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.75} strokeWidth={1.2} />
            <rect x="92" y="212" width="22" height="34" fill={dir.accent} fillOpacity={0.1} stroke={dir.ivory} strokeOpacity={0.5} strokeWidth={1.2} />

            <PicketBoard dir={dir} x={60} y={206} label="MOGOK" o={pop(at + 14)} />
            <PicketBoard dir={dir} x={122} y={208} label="UPAH" o={pop(at + 22)} />
          </g>
          <text x="104" y="264" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent} opacity={factoryO}>
            PORONG · PT CATUR PUTRA SURYA
          </text>

          <g opacity={interpolate(frame, [at + 18, at + 32], [0, 1], clamp)}>
            <path d="M238 148 Q315 116 392 148" fill="none" stroke={dir.accent} strokeWidth={2.2} strokeDasharray={170} strokeDashoffset={170 * (1 - routeP)} />
            {routeP >= 1 ? <circle cx="392" cy="148" r={3.4} fill={dir.accent2} /> : null}
            {travel > 0 && travel < 1 ? (
              <g>
                <circle cx={dotX} cy={dotY} r={8} fill={dir.danger} fillOpacity={0.22} />
                <circle cx={dotX} cy={dotY} r={3.8} fill={dir.danger} />
              </g>
            ) : null}
            <text x="315" y="124" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2}>
              3 HARI
            </text>
            <text x="232" y="132" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.04em" fill={dir.accent}>
              3 MEI 1993
            </text>
            <text x="232" y="145" textAnchor="end" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.05em" fill={dir.muted}>
              MENGHILANG
            </text>
            <text x="400" y="132" textAnchor="start" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.04em" fill={dir.accent}>
              8 MEI 1993
            </text>
            <text x="400" y="145" textAnchor="start" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.05em" fill={dir.muted}>
              DITEMUKAN
            </text>
          </g>

          <g opacity={hutO}>
            <path d="M270 206 L260 236 H280 Z" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.5} strokeWidth={1.2} />
            <line x1="270" y1="236" x2="270" y2="240" stroke={dir.muted} strokeWidth={1.4} />
            <path d="M360 200 L349 234 H371 Z" fill={dir.accent} fillOpacity={0.14} stroke={dir.accent} strokeOpacity={0.5} strokeWidth={1.2} />
            <line x1="360" y1="234" x2="360" y2="240" stroke={dir.muted} strokeWidth={1.4} />
            <line x1="274" y1="240" x2="366" y2="240" stroke={dir.muted} strokeOpacity={0.5} strokeWidth={1.2} />

            <rect x="298" y="202" width="36" height="36" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.5} />
            <path d="M286 202 L316 176 L346 202 Z" fill={dir.panel} stroke={dir.ivory} strokeWidth={1.5} strokeLinejoin="round" />
            <rect x="311" y="212" width="10" height="26" fill={dir.inkDeep} stroke={dir.muted} strokeWidth={1.2} />
            <path d="M288 204 L304 190 M344 204 L328 190" stroke={dir.muted} strokeOpacity={0.5} strokeWidth={1} />
          </g>
          <text x="316" y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.04em" fill={dir.muted} opacity={hutO}>
            GUBUK · WILANGAN, NGANJUK
          </text>

          <g opacity={memO}>
            <text x="532" y="112" textAnchor="middle" fontFamily={FONT.serif} fontSize="25" letterSpacing="0.04em" fill={dir.ivory}>
              MARSINAH
            </text>
            <text x="532" y="128" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2}>
              24 TAHUN · BURUH
            </text>
            <text x="532" y="144" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.accent}>
              PAHLAWAN BURUH
            </text>

            <circle cx="532" cy="166" r="38" fill={dir.accent2} fillOpacity={0.04 + 0.025 * Math.sin(frame * 0.1)} />
            <circle cx="532" cy="166" r="25" fill={dir.accent2} fillOpacity={0.07 + 0.035 * Math.sin(frame * 0.14 + 1)} />

            <rect x="510" y="232" width="44" height="8" fill={dir.panel} stroke={dir.muted} strokeWidth={1.3} />
            <rect x="520" y="186" width="24" height="46" fill={dir.paper} stroke={dir.ivory} strokeWidth={1.3} />
            <rect x="522" y="186" width="3" height="9" fill={dir.ivory} fillOpacity={0.5} />
            <rect x="537" y="186" width="3" height="13" fill={dir.ivory} fillOpacity={0.5} />
            <line x1="532" y1="186" x2="532" y2="180" stroke={dir.muted} strokeWidth={1.4} />
            <g transform={`translate(532 180) scale(${flickX} ${flickY}) translate(-532 -180)`}>
              <path d="M532 154 C 539 163 540 173 532 180 C 524 173 525 163 532 154 Z" fill={dir.accent2} />
              <path d="M532 165 C 535 170 535 175 532 178 C 529 175 529 170 532 165 Z" fill={dir.ivory} fillOpacity={0.8} />
            </g>
          </g>
          <text x="532" y="256" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="9.5" letterSpacing="0.04em" fill={dir.accent} opacity={memO}>
            PENGHARGAAN YAP THIAM HIEN
          </text>

          {chapter.highlight.length > 0 ? (
            <text x="612" y="270" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent2} opacity={memO}>
              {cut(chapter.highlight.slice(0, 2).join(" · ").toUpperCase(), 44)}
            </text>
          ) : null}

          <line x1="64" y1="300" x2="574" y2="300" stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={2} />
          <line x1="64" y1="300" x2={railX} y2="300" stroke={dir.accent} strokeWidth={2.6} />
          {STAGES.map((s, i) => {
            const x = 64 + i * 102;
            const isCur = i === stage;
            const isPast = i < stage;
            const col = isCur ? dir.danger : isPast ? dir.accent : dir.muted;
            return (
              <g key={s.label} opacity={interpolate(frame, [at + 18 + i * 7, at + 38 + i * 7], [0, 1], clamp)}>
                <text x={x} y="286" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={col}>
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
