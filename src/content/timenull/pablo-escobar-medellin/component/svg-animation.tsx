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
  return fit((m ? m[0] : s).replace(/\s+/g, " ").trim().toUpperCase(), 18);
};
const babShort = (s: string) => fit(s.replace(/^BAB\s*[–—-]?\s*/i, "").trim().toUpperCase(), 18);

const HUB: [number, number] = [104, 236];
const AS: [number, number] = [388, 88];
const ARCS: Array<{ ctrl: [number, number]; path: string }> = [
  { ctrl: [238, 20], path: "M104 236 Q238 20 388 88" },
  { ctrl: [256, 42], path: "M104 236 Q256 42 388 92" },
  { ctrl: [226, 58], path: "M104 236 Q226 58 388 96" },
];
const quadAt = (a: [number, number], ctrl: [number, number], b: [number, number], s: number): [number, number] => {
  const u = 1 - s;
  return [u * u * a[0] + 2 * u * s * ctrl[0] + s * s * b[0], u * u * a[1] + 2 * u * s * ctrl[1] + s * s * b[1]];
};

function House({ dir, x, y, p, hot }: { dir: ArtDirection; x: number; y: number; p: number; hot?: boolean }) {
  const col = hot ? dir.danger : dir.accent;
  return (
    <g opacity={p}>
      <rect x={x - 7} y={y - 9} width="14" height="10" fill={dir.inkDeep} stroke={col} strokeWidth="1.2" strokeOpacity="0.65" />
      <path d={`M${x - 9} ${y - 9} L${x} ${y - 16} L${x + 9} ${y - 9}`} fill="none" stroke={col} strokeWidth="1.2" strokeOpacity="0.65" strokeLinejoin="round" />
      <rect x={x - 2} y={y - 6} width="4" height="4" fill={hot ? dir.danger : dir.accent} opacity="0.7" />
    </g>
  );
}

function Plane({ dir, x, y, hot }: { dir: ArtDirection; x: number; y: number; hot: boolean }) {
  const col = hot ? dir.danger : dir.accent2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points="-2,0 -9,-8 -5,-8 4,0 -5,8 -9,8" fill={col} />
      <path d="M-12 0 H11 M-7 -5 L-12 -5 M-7 5 L-12 5" stroke={col} strokeWidth="1.6" strokeLinecap="round" />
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

  const fixedIdx = (() => {
    const m = /^bab-(\d+)$/.exec(chapter.id);
    if (m) return Math.min(n - 1, Math.max(0, Number(m[1]) - 1));
    if (chapter.id === "vonis" || chapter.id === "sesudahnya") return 4;
    return null;
  })();
  const cur = fixedIdx ?? Math.min(n - 1, Math.floor(prog * n));

  const hubHot = chapter.id === "bab-1" || chapter.id === "prolog";
  const galanHot = chapter.id === "bab-2";
  const planeHot = chapter.id === "bab-3";
  const catedralHot = chapter.id === "bab-4";
  const roofHot = chapter.id === "bab-5" || chapter.id === "vonis" || chapter.id === "sesudahnya";

  const frameP = fadeIn(frame, at + 2, 18);
  const routeP = fadeIn(frame, at + 10, 26);
  const arcPhase = t * 0.0055;
  const hubRings = [0, 1].map((i) => 10 + ((t * 0.55 + i * 15) % 30));
  const roofRing = 14 + ((t * 0.6) % 18);
  const asRing = 12 + ((t * 0.5 + 8) % 20);
  const galanP = fadeIn(frame, at + 26, 16);
  const catedralP = fadeIn(frame, at + 34, 18);
  const planeP = fadeIn(frame, at + 42, 16);
  const roofP = fadeIn(frame, at + 50, 16);
  const clip = "esc-tableau-clip";

  const houses: Array<{ x: number; y: number }> = [
    { x: 40, y: 251 },
    { x: 62, y: 232 },
    { x: 82, y: 240 },
    { x: 122, y: 240 },
    { x: 138, y: 232 },
    { x: 250, y: 220 },
    { x: 286, y: 210 },
    { x: 330, y: 212 },
    { x: 380, y: 214 },
  ];

  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
        <defs>
          <clipPath id={clip}>
            <rect x="20" y="50" width="410" height="250" rx="10" />
          </clipPath>
        </defs>
        <rect x="1" y="1" width="638" height="358" rx="12" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.35" opacity={panelIn} />

        <g opacity={panelIn}>
          <text x="22" y="31" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.13em" fill={dir.accent}>MEDELLÍN · KARTEL &amp; NEGARA</text>
          <text x="618" y="31" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted}>ILUSTRASI · {fit(chapter.dateLabel.toUpperCase(), 32)}</text>
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="50" width="410" height="250" rx="10" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.45" />
          <g clipPath={`url(#${clip})`}>
            <text x="32" y="72" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent}>MEDELLÍN → PASAR DUNIA</text>

            <g opacity={frameP}>
              <polygon
                points="24,300 24,250 60,228 100,242 140,224 176,242 204,202 238,218 270,198 300,216 340,200 364,214 392,198 426,224 426,300"
                fill={dir.panel}
                stroke={dir.muted}
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {houses.map((hs, i) => (
                <House key={i} dir={dir} x={hs.x} y={hs.y} p={fadeIn(frame, at + 6 + i * 3, 12)} />
              ))}
            </g>

            <g opacity={routeP}>
              {ARCS.map((arc, i) => (
                <path key={i} d={arc.path} fill="none" stroke={dir.accent} strokeWidth="1.4" strokeOpacity="0.55" strokeDasharray="5 6" strokeDashoffset={-t * 0.6} />
              ))}
              {ARCS.map((arc, i) =>
                [0, 1].map((k) => {
                  const s = (arcPhase + i * 0.31 + k * 0.5) % 1;
                  if (s < 0.06 || s > 0.94) return null;
                  const [px, py] = quadAt(HUB, arc.ctrl, AS, s);
                  return <circle key={`${i}-${k}`} cx={px} cy={py} r="3" fill={i === 1 ? dir.accent2 : dir.accent} opacity={Math.sin(Math.PI * s)} />;
                }),
              )}
            </g>

            <g opacity={routeP}>
              <circle cx={AS[0]} cy={AS[1]} r={asRing} fill="none" stroke={dir.accent2} strokeWidth="1.2" opacity={Math.max(0, 0.5 * (1 - asRing / 32))} />
              <circle cx={AS[0]} cy={AS[1]} r="9" fill={dir.inkDeep} stroke={dir.accent2} strokeWidth="2" />
              <circle cx={AS[0]} cy={AS[1]} r="3" fill={dir.accent2} />
              <text x={AS[0]} y={AS[1] - 16} textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="14" letterSpacing="0.08em" fill={dir.accent2}>AS</text>
            </g>

            <g opacity={frameP}>
              {hubRings.map((r, i) => (
                <circle key={i} cx={HUB[0]} cy={HUB[1]} r={r} fill="none" stroke={hubHot ? dir.danger : dir.accent} strokeWidth="1.3" opacity={Math.max(0, 0.55 * (1 - (r - 10) / 30))} />
              ))}
              <circle cx={HUB[0]} cy={HUB[1]} r="6.5" fill={hubHot ? dir.danger : dir.accent} stroke={dir.inkDeep} strokeWidth="2" />
              <text x={HUB[0]} y={HUB[1] + 24} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.08em" fill={dir.ivory}>MEDELLÍN</text>
            </g>

            <g opacity={galanP}>
              <line x1="172" y1="228" x2="172" y2="238" stroke={galanHot ? dir.danger : dir.accent2} strokeWidth="1.8" />
              <circle cx="172" cy="225" r="4.2" fill={galanHot ? dir.danger : dir.accent2} stroke={dir.inkDeep} strokeWidth="1.4" />
              {galanHot ? <circle cx="172" cy="225" r="8.5" fill="none" stroke={dir.danger} strokeWidth="1.2" opacity="0.65" /> : null}
              <text x="176" y="256" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={galanHot ? dir.danger : dir.accent2}>GALÁN 1989</text>
            </g>

            <g opacity={catedralP}>
              <g transform="translate(204 186)">
                {catedralHot ? <circle cx="0" cy="0" r="30" fill="none" stroke={dir.danger} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.7" /> : null}
                <rect x="-17" y="-2" width="34" height="16" fill={dir.inkDeep} stroke={catedralHot ? dir.danger : dir.accent2} strokeWidth="1.5" />
                <path d="M-6 14 V5 A6 6 0 0 1 6 5 V14 Z" fill={dir.panel} stroke={catedralHot ? dir.danger : dir.accent2} strokeWidth="1.3" />
                <rect x="-6" y="-12" width="12" height="10" fill={dir.panel} stroke={catedralHot ? dir.danger : dir.accent2} strokeWidth="1.4" />
                <path d="M-8 -12 L0 -19 L8 -12" fill="none" stroke={catedralHot ? dir.danger : dir.accent2} strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M-17 3 H17" stroke={dir.accent} strokeWidth="1" opacity="0.5" />
              </g>
              <text x="204" y="148" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={catedralHot ? dir.danger : dir.accent2}>LA CATEDRAL</text>
              <text x="204" y="161" textAnchor="middle" fontFamily={FONT.mono} fontWeight="500" fontSize="10" fill={dir.muted}>1991–1992</text>
            </g>

            <g opacity={planeP}>
              <line x1="236" y1="140" x2="278" y2="140" stroke={dir.muted} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.6" />
              <Plane dir={dir} x={300 + Math.sin(t * 0.03) * 8} y={140 + Math.sin(t * 0.07) * 2} hot={planeHot} />
              <text x="296" y="124" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={planeHot ? dir.danger : dir.accent2}>AVIANCA 203 · 110 TEWAS</text>
            </g>

            <g opacity={roofP}>
              {roofHot ? <circle cx="364" cy="204" r={roofRing} fill="none" stroke={dir.danger} strokeWidth="1.4" opacity={Math.max(0, 0.65 * (1 - (roofRing - 14) / 18))} /> : null}
              <House dir={dir} x={364} y={212} p={1} hot={roofHot} />
              <text x="364" y="184" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={roofHot ? dir.danger : dir.accent2}>ATAP · 2 DES 1993</text>
            </g>
          </g>
        </g>

        <g opacity={panelIn}>
          <rect x="446" y="50" width="174" height="250" rx="10" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          <text x="460" y="71" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent}>BUKU BESAR KARTEL</text>

          {ms.map((m, i) => {
            const p = fadeIn(frame, at + 8 + i * 4, 16);
            const base = 96 + i * 42;
            const active = i === cur;
            return (
              <g key={i} opacity={p} transform={`translate(${(1 - p) * 10} 0)`}>
                {active ? (
                  <>
                    <rect x="452" y={base - 19} width="156" height="37" rx="5" fill={dir.accent} opacity="0.15" />
                    <rect x="452" y={base - 14} width="2.6" height="27" rx="1.3" fill={dir.danger} />
                  </>
                ) : null}
                <text x="464" y={base - 4} fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={active ? dir.accent : dir.muted}>{dateShort(m.dateLabel)}</text>
                <text x="464" y={base + 13} fontFamily={FONT.display} fontWeight="800" fontSize="12" letterSpacing="0.02em" fill={dir.ivory} opacity={active ? 1 : 0.72}>{babShort(m.chapter)}</text>
                <text x="602" y={base - 4} textAnchor="end" fontFamily={FONT.mono} fontWeight="500" fontSize="10" fill={active ? dir.danger : dir.muted} opacity="0.8">{`0${i + 1}`}</text>
              </g>
            );
          })}
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="308" width="600" height="40" rx="8" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          <text x="34" y="325" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.danger}>STATUS HUKUM</text>
          <text x="34" y="341" fontFamily={FONT.mono} fontWeight="500" fontSize="10" letterSpacing="0.03em" fill={dir.muted}>BUKAN VONIS PENGADILAN</text>
          <text x="608" y="334" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.03em" fill={dir.ivory}>TEWAS TERTEMBAK POLISI · 2 DES 1993 · TIDAK PERNAH DIVONIS</text>
        </g>
      </svg>
    </div>
  );
}
