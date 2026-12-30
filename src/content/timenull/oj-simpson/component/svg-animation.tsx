import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
const fadeIn = (frame: number, start: number, len = 18) => ease((frame - start) / len);
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const dateShort = (s: string) => {
  const m = s.match(/\d{1,2}\s+[A-Za-z]+\s+\d{4}|[A-Za-z]+\s+\d{4}|\d{4}(?:\s*[–—-]\s*(?:\d{4}|kini))?/i);
  return fit((m ? m[0] : s).replace(/\s+/g, " ").trim().toUpperCase(), 16);
};

function Glove({ dir, x, y, p, active, rot, pulse }: { dir: ArtDirection; x: number; y: number; p: number; active: boolean; rot: number; pulse: number }) {
  const fingers = [
    { dx: -18, h: 24 },
    { dx: -9, h: 29 },
    { dx: 0, h: 31 },
    { dx: 9, h: 27 },
  ];
  return (
    <g transform={`translate(${x} ${y + (1 - p) * -16}) rotate(${rot} 0 24) scale(0.8)`} opacity={p}>
      {active ? (
        <>
          <circle cx="0" cy="8" r={42 + pulse * 14} fill="none" stroke={dir.accent} strokeWidth="1.3" opacity={(1 - pulse) * 0.7} />
          <circle cx="0" cy="8" r="42" fill="none" stroke={dir.accent} strokeWidth="1.1" strokeDasharray="3 6" opacity="0.55" />
        </>
      ) : null}
      {fingers.map((f, i) => (
        <rect key={i} x={f.dx - 4} y={-f.h} width="8" height={f.h + 8} rx="4" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
      ))}
      <rect x="-22" y="-6" width="44" height="40" rx="13" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
      <rect x="13" y="6" width="9" height="25" rx="4.5" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" transform="rotate(32 17 10)" />
      <path d="M-13 14 H13" stroke={dir.accent2} strokeWidth="1.2" strokeDasharray="3 4" fill="none" />
      <path d="M-13 21 H13" stroke={dir.accent2} strokeWidth="1.2" strokeDasharray="3 4" fill="none" />
      <rect x="-22" y="30" width="44" height="11" rx="3" fill={dir.accent} opacity="0.85" />
      <rect x="-22" y="30" width="44" height="11" rx="3" fill="none" stroke={dir.ivory} strokeWidth="1" opacity="0.5" />
    </g>
  );
}

function Bronco({ dir, x, y, p, tilt }: { dir: ArtDirection; x: number; y: number; p: number; tilt: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} opacity={p}>
      <rect x="-26" y="-13" width="52" height="16" rx="4" fill={dir.ivory} />
      <path d="M-17 -13 L-11 -21 H7 L14 -13 Z" fill={dir.ivory} />
      <rect x="-9" y="-19" width="9" height="6" rx="1" fill={dir.inkDeep} opacity="0.7" />
      <rect x="3" y="-19" width="8" height="6" rx="1" fill={dir.inkDeep} opacity="0.7" />
      <circle cx="-15" cy="4" r="5.4" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
      <circle cx="15" cy="4" r="5.4" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
      <rect x="23" y="-8" width="4" height="4" rx="1" fill={dir.accent} />
    </g>
  );
}

function Heli({ dir, x, y, t }: { dir: ArtDirection; x: number; y: number; t: number }) {
  const spin = 0.25 + Math.abs(Math.cos(t * 0.45)) * 0.75;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-8 5 L-27 56 H13 L8 5 Z" fill={dir.accent} opacity="0.11" />
      <line x1={-27 * spin} y1="-9" x2={27 * spin} y2="-9" stroke={dir.accent2} strokeWidth="2.2" />
      <line x1="0" y1="-9" x2="0" y2="-3" stroke={dir.accent2} strokeWidth="1.6" />
      <rect x="-11" y="-4" width="20" height="9" rx="4" fill={dir.accent2} />
      <path d="M9 -1 H25" stroke={dir.accent2} strokeWidth="2" strokeLinecap="round" />
      <path d="M-7 5 V9 M4 5 V9" stroke={dir.accent2} strokeWidth="1.4" />
    </g>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const prog = Math.min(1, t / Math.max(1, dur - at));
  const panelIn = fadeIn(frame, at, 16);
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const n = ms.length;
  const xAt = (i: number) => 52 + (i * 536) / Math.max(1, n - 1);

  const fixedIdx = (() => {
    const m = /^bab-(\d+)$/.exec(chapter.id);
    if (m) return Math.min(n - 1, Math.max(0, Number(m[1]) - 1));
    if (chapter.id === "vonis") return 3;
    if (chapter.id === "sesudahnya") return 4;
    return null;
  })();
  const cur = fixedIdx ?? Math.min(n - 1, Math.floor(prog * n));
  const markerX = fixedIdx !== null ? xAt(fixedIdx) : 52 + 536 * prog;

  const activeVerdict = chapter.id === "bab-5" || chapter.id === "bab-6" ? 1 : chapter.id === "bab-3" || chapter.id === "bab-4" || chapter.id === "vonis" ? 0 : -1;
  const gloveActive = chapter.id === "bab-3" || chapter.id === "bab-4" || chapter.id === "bab-5" || chapter.id === "bab-6" || chapter.id === "vonis";
  const chaseHot = chapter.id === "bab-1" || chapter.id === "bab-2";

  const buildP = fadeIn(frame, at + 2, 16);
  const gloveP = fadeIn(frame, at + 10, 22);
  const bx = 176 + prog * 162;
  const pulse = ((t * 0.55) % 24) / 24;
  const rot = -14 + Math.sin(t * 0.035) * 5;
  const row1P = fadeIn(frame, at + 18, 18);
  const row2P = fadeIn(frame, at + 34, 18);

  const rows = [
    {
      tag: "PIDANA · 1995",
      line: "NOT GUILTY",
      size: 20,
      color: dir.ivory,
      accent: dir.accent,
      active: activeVerdict === 0,
      p: row1P,
      y: 176,
    },
    {
      tag: "PERDATA · 1997",
      line: "BERTANGGUNG JAWAB",
      size: 14,
      color: dir.accent2,
      accent: dir.accent2,
      active: activeVerdict === 1,
      p: row2P,
      y: 223,
    },
  ];

  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
        <rect x="1" y="1" width="638" height="358" rx="12" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.35" opacity={panelIn} />

        <g opacity={panelIn}>
          <text x="22" y="31" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.14em" fill={dir.accent}>BRENTWOOD · DUA PENGADILAN</text>
          <text x="618" y="31" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted}>ILUSTRASI · {fit(chapter.dateLabel.toUpperCase(), 32)}</text>
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="50" width="380" height="240" rx="10" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.45" />
          <text x="33" y="73" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent}>BRENTWOOD · LOS ANGELES</text>

          <g opacity={chaseHot ? 1 : 0.72}>
            <rect x="256" y="60" width="136" height="24" rx="5" fill={dir.panel} stroke={chaseHot ? dir.danger : dir.accent} strokeWidth="1.2" strokeOpacity="0.85" />
            <rect x="266" y="67" width="15" height="11" rx="2" fill="none" stroke={dir.accent} strokeWidth="1.6" />
            <path d="M270 67 L266 62 M278 67 L282 62" stroke={dir.accent} strokeWidth="1.4" />
            <text x="288" y="77" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={dir.ivory}>95 JUTA MENONTON</text>
          </g>

          <g opacity={buildP}>
            <rect x="36" y="116" width="114" height="130" rx="3" fill={dir.panel} stroke={dir.accent} strokeWidth="1.6" />
            <path d="M36 116 H150" stroke={dir.ivory} strokeWidth="2.2" opacity="0.75" />
            <rect x="86" y="238" width="24" height="8" rx="2" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.2" opacity="0.8" />
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 3 }).map((__, col) => {
                const lit = (r === 1 && col === 2) || (r === 3 && col === 0);
                const wp = fadeIn(frame, at + 5 + (r * 3 + col) * 1.8, 10);
                return (
                  <rect
                    key={`w-${r}-${col}`}
                    x={48 + col * 34}
                    y={128 + r * 29}
                    width="22"
                    height="17"
                    rx="1.5"
                    fill={lit ? dir.paper : dir.inkDeep}
                    fillOpacity={lit ? 0.35 + 0.55 * wp : 1}
                    stroke={lit ? dir.accent : dir.muted}
                    strokeWidth="1"
                    strokeOpacity={lit ? 0.9 : 0.55}
                    opacity={wp}
                  />
                );
              }),
            )}
            <path d="M150 242 H166 V228 H150 V214 H166 V200 H150 V186 H166" fill="none" stroke={dir.accent2} strokeWidth="1.5" opacity="0.8" />
            <polygon points="92,246 110,246 128,268 72,268" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.5" />
          </g>

          <rect x="28" y="266" width="364" height="26" rx="4" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.5" />
          <line x1="34" y1="283" x2="386" y2="283" stroke={dir.accent} strokeWidth="1.3" strokeOpacity="0.4" strokeDasharray="10 8" strokeDashoffset={-t * 1.4} />

          <g opacity={fadeIn(frame, at + 8, 16)}>
            <Heli dir={dir} x={bx + 8} y={210 + Math.sin(t * 0.07) * 1.5} t={t} />
            <text x={bx + 8} y="193" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent2}>56 KM/JAM</text>
          </g>
          <Bronco dir={dir} x={bx} y={280 + Math.sin(t * 0.16) * 0.6} p={fadeIn(frame, at + 6, 14)} tilt={Math.sin(t * 0.09) * 0.8} />
        </g>

        <g opacity={panelIn}>
          <rect x="414" y="50" width="206" height="240" rx="10" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          <text x="428" y="73" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.12em" fill={dir.accent}>DUA PENGADILAN</text>

          <Glove dir={dir} x={517} y={116} p={gloveP} active={gloveActive} rot={rot} pulse={pulse} />
          <text x="517" y="161" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={gloveActive ? dir.accent2 : dir.muted}>BUKTI · SARUNG TANGAN</text>
          <line x1="428" y1="169" x2="606" y2="169" stroke={dir.muted} strokeWidth="1" opacity="0.4" />

          {rows.map((r, i) => (
            <g key={i} opacity={r.p} transform={`translate(${(1 - r.p) * 14} 0)`}>
              {r.active ? <rect x="422" y={r.y} width="190" height={i === 0 ? 42 : 62} rx="6" fill={r.accent} opacity="0.13" /> : null}
              {r.active ? <rect x="422" y={r.y + 4} width="3" height={i === 0 ? 34 : 54} rx="1.5" fill={r.active ? dir.danger : r.accent} /> : null}
              <text x="434" y={r.y + 15} fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={r.active ? r.accent : dir.muted}>{r.tag}</text>
              <text x="434" y={r.y + (i === 0 ? 38 : 36)} fontFamily={FONT.display} fontWeight="800" fontSize={r.size} fill={r.active ? r.color : dir.ivory} opacity={r.active ? 1 : 0.82}>{r.line}</text>
              {i === 0 ? (
                <g opacity={r.active ? 1 : 0.55}>
                  <circle cx="588" cy={r.y + 24} r="10" fill="none" stroke={dir.accent} strokeWidth="1.6" />
                  <path d={`M582 ${r.y + 24} l4 4 l8 -9`} fill="none" stroke={dir.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : (
                <>
                  <text x="434" y={r.y + 54} fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={dir.danger}>US$33,5 JUTA</text>
                  <text x="604" y={r.y + 54} textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>GANTI RUGI</text>
                </>
              )}
            </g>
          ))}
        </g>

        <g opacity={panelIn}>
          <line x1="44" y1="324" x2="596" y2="324" stroke={dir.muted} strokeWidth="1.5" opacity="0.4" />
          <line x1="44" y1="324" x2={markerX} y2="324" stroke={dir.accent} strokeWidth="2" opacity="0.85" />
          {ms.map((m, i) => {
            const p = fadeIn(frame, at + 6 + i * 4, 14);
            const active = i === cur;
            const visited = xAt(i) <= markerX + 1;
            return (
              <g key={i} opacity={p}>
                <circle cx={xAt(i)} cy="324" r={active ? 6.5 : 4.5} fill={visited ? (active ? dir.danger : dir.accent) : dir.inkDeep} stroke={active ? dir.danger : dir.accent} strokeWidth="1.8" />
                <text x={xAt(i)} y="345" textAnchor="middle" fontFamily={FONT.mono} fontWeight={active ? "700" : "500"} fontSize="10" fill={active ? dir.accent : dir.ivory} opacity={active ? 1 : 0.72}>{dateShort(m.dateLabel)}</text>
              </g>
            );
          })}
          <circle cx={markerX} cy="324" r="9.5" fill="none" stroke={dir.accent} strokeWidth="1.2" opacity={0.45 + 0.35 * Math.sin(t * 0.16)} />
        </g>
      </svg>
    </div>
  );
}
