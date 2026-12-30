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
const babShort = (s: string) => fit(s.replace(/^BAB\s*[—–-]?\s*/i, "").trim().toUpperCase(), 18);

const BUILDING = "132,84 406,84 406,252 206,252 198,238 186,226 170,214 182,200 162,184 174,170 156,154 170,138 152,122 166,108 146,98";
const ROW_MIN_X = [140, 150, 160, 156, 172, 168, 180, 188, 200];

function Stat({ dir, x, value, target, label, color, p }: { dir: ArtDirection; x: number; value: number; target: number; label: string; color: string; p: number }) {
  return (
    <g opacity={p}>
      <text x={x} y="92" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="23" fill={color}>{Math.round(interpolateNumber(value, target))}</text>
      <text x={x} y="107" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={color}>{label}</text>
    </g>
  );
}
const interpolateNumber = (p: number, target: number) => target * Math.min(1, Math.max(0, p));

function Chair({ dir, x, p, hot }: { dir: ArtDirection; x: number; p: number; hot: boolean }) {
  const col = hot ? dir.accent2 : dir.muted;
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 6})`}>
      <path d={`M${x} 334 V321 H${x + 8} V334 H${x}`} fill="none" stroke={col} strokeWidth="1.5" strokeLinejoin="round" />
      <path d={`M${x} 334 V342 M${x + 8} 334 V342`} stroke={col} strokeWidth="1.5" strokeLinecap="round" />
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
    if (chapter.id === "vonis") return 3;
    if (chapter.id === "sesudahnya") return 4;
    return null;
  })();
  const cur = fixedIdx ?? Math.min(n - 1, Math.floor(prog * n));
  const plateHot = chapter.id === "bab-2";
  const memorialHot = chapter.id === "bab-5" || chapter.id === "sesudahnya" || chapter.id === "tribute";
  const blastHot = chapter.id === "bab-1" || chapter.id === "prolog";

  const buildP = fadeIn(frame, at + 2, 18);
  const truckP = fadeIn(frame, at + 2, 20);
  const statP = fadeIn(frame, at + 14, 18);
  const countP = fadeIn(frame, at + 16, 40);
  const colon = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.08));
  const ringAge = t - 22;
  const ring1 = ringAge > 0 ? (ringAge * 0.95) % 78 : -1;
  const ring2 = ringAge > 0 ? ((ringAge * 0.95) % 78 + 39) % 78 : -1;
  const clip = "okc-tableau-clip";
  const activeRowP = fadeIn(frame, at + 10 + cur * 4, 18);

  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
        <defs>
          <clipPath id={clip}>
            <rect x="20" y="50" width="400" height="250" rx="10" />
          </clipPath>
        </defs>
        <rect x="1" y="1" width="638" height="358" rx="12" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.35" opacity={panelIn} />

        <g opacity={panelIn}>
          <text x="22" y="31" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.13em" fill={dir.accent}>ALFRED P. MURRAH FEDERAL BUILDING</text>
          <text x="618" y="31" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted}>ILUSTRASI · {fit(chapter.dateLabel.toUpperCase(), 30)}</text>
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="50" width="400" height="250" rx="10" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.45" />
          <g clipPath={`url(#${clip})`}>
            <text x="34" y="70" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2}>OKLAHOMA CITY · 19 APRIL 1995</text>

            <text x="34" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="32" fill={blastHot ? dir.danger : dir.accent}>09</text>
            <text x="76" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="32" fill={blastHot ? dir.danger : dir.accent} opacity={colon}>:</text>
            <text x="88" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="32" fill={blastHot ? dir.danger : dir.accent}>02</text>
            <text x="34" y="121" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.danger}>SEPERTIGA RUNTUH</text>

            <g opacity={buildP}>
              <polygon points={BUILDING} fill={dir.panel} stroke={dir.accent2} strokeWidth="1.4" strokeOpacity="0.6" strokeLinejoin="round" />
              {Array.from({ length: 9 }).map((_, row) =>
                Array.from({ length: 8 }).map((__, col) => {
                  const wx = 140 + col * 33.5;
                  if (wx < ROW_MIN_X[row] - 2) return null;
                  const wp = fadeIn(frame, at + 5 + row * 2.2 + col * 1.1, 10);
                  return (
                    <rect
                      key={`w-${row}-${col}`}
                      x={wx}
                      y={92 + row * 18.1}
                      width="22"
                      height="10"
                      rx="1"
                      fill={dir.inkDeep}
                      stroke={dir.muted}
                      strokeWidth="1"
                      strokeOpacity="0.7"
                      opacity={wp}
                    />
                  );
                }),
              )}
              <line x1="132" y1="84" x2="406" y2="84" stroke={dir.accent2} strokeWidth="2" opacity="0.65" />
              {[168, 200, 232, 264, 296, 328, 360, 392].map((sx, i) => (
                <line key={i} x1={sx} y1="84" x2={sx} y2="92" stroke={dir.accent2} strokeWidth="1.2" opacity="0.35" />
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={`d-${i}`} x={182 + i * 13} y={244 - (i % 2) * 5} width="9" height="4" rx="1" fill={dir.muted} opacity="0.55" />
              ))}
            </g>

            {ringAge > 0 ? (
              <>
                <circle cx="116" cy="236" r={ring1} fill="none" stroke={dir.accent} strokeWidth="2" opacity={Math.max(0, 0.55 * (1 - ring1 / 78))} />
                <circle cx="116" cy="236" r={ring2} fill="none" stroke={dir.danger} strokeWidth="1.4" opacity={Math.max(0, 0.4 * (1 - ring2 / 78))} />
              </>
            ) : null}

            <line x1="26" y1="258" x2="414" y2="258" stroke={dir.muted} strokeWidth="1.6" opacity="0.4" />
            <g transform={`translate(${-(1 - truckP) * 48} 0)`} opacity={truckP}>
              <rect x="60" y="214" width="66" height="38" rx="2" fill={dir.paper} />
              <rect x="60" y="214" width="66" height="38" rx="2" fill="none" stroke={dir.ivory} strokeWidth="1.2" opacity="0.5" />
              <text x="93" y="238" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.08em" fill={dir.panel}>RYDER</text>
              <path d="M42 252 V234 H54 L60 224 V252 Z" fill={dir.accent} />
              <rect x="46" y="236" width="9" height="8" rx="1" fill={dir.inkDeep} opacity="0.75" />
              <circle cx="53" cy="253" r="6" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
              <circle cx="112" cy="253" r="6" fill={dir.inkDeep} stroke={dir.ivory} strokeWidth="1.6" />
            </g>
            <text x="34" y="282" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.accent2} opacity="0.9">TRUK RYDER · ±2 TON ANFO</text>

            <g opacity={fadeIn(frame, at + 10, 16)}>
              <rect x="282" y="58" width="128" height="22" rx="5" fill={dir.panel} stroke={plateHot ? dir.danger : dir.accent2} strokeWidth="1.2" strokeOpacity="0.8" />
              <rect x="291" y="64" width="24" height="11" rx="2" fill="none" stroke={plateHot ? dir.danger : dir.accent2} strokeWidth="1.4" strokeDasharray="3 2" />
              <text x="322" y="74" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={plateHot ? dir.danger : dir.accent2}>PLAT HILANG</text>
            </g>
          </g>
        </g>

        <g opacity={panelIn}>
          <rect x="432" y="50" width="188" height="250" rx="10" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          <text x="444" y="69" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.12em" fill={dir.accent}>DAMPAK</text>

          <Stat dir={dir} x={466} value={countP} target={168} label="TEWAS" color={dir.danger} p={statP} />
          <Stat dir={dir} x={526} value={countP} target={680} label="TERLUKA" color={dir.accent} p={fadeIn(frame, at + 17, 18)} />
          <Stat dir={dir} x={586} value={countP} target={19} label="ANAK" color={dir.accent2} p={fadeIn(frame, at + 20, 18)} />
          <text x="526" y="122" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={dir.accent2} opacity={0.85 * statP}>19 ANAK DI PENITIPAN HARI</text>
          <line x1="444" y1="128" x2="608" y2="128" stroke={dir.muted} strokeWidth="1" opacity="0.35" />

          {ms.map((m, i) => {
            const p = fadeIn(frame, at + 8 + i * 4, 16);
            const base = 143 + i * 31;
            const active = i === cur;
            return (
              <g key={i} opacity={p}>
                {active ? (
                  <g opacity={activeRowP}>
                    <rect x="438" y={base - 10} width="176" height="28" rx="5" fill={dir.accent} opacity="0.14" />
                    <rect x="438" y={base - 6} width="2.6" height="20" rx="1.3" fill={dir.danger} />
                  </g>
                ) : null}
                <text x="448" y={base} fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={active ? dir.accent : dir.muted}>{dateShort(m.dateLabel)}</text>
                <text x="448" y={base + 13} fontFamily={FONT.display} fontWeight="800" fontSize="11.5" letterSpacing="0.02em" fill={dir.ivory} opacity={active ? 1 : 0.74}>{babShort(m.chapter)}</text>
                {active ? <circle cx="606" cy={base + 5} r="3.2" fill={dir.danger} /> : null}
              </g>
            );
          })}
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="308" width="600" height="40" rx="8" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          {Array.from({ length: 12 }).map((_, i) => {
            const p = fadeIn(frame, at + 12 + i * 2, 12);
            const hot = memorialHot && (i === 7 || i === 8);
            return <Chair key={i} dir={dir} x={40 + i * 14} p={p} hot={hot} />;
          })}
          <text x="224" y="326" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.08em" fill={memorialHot ? dir.accent2 : dir.ivory} opacity={fadeIn(frame, at + 22, 16)}>168 KURSI KOSONG</text>
          <text x="224" y="341" fontFamily={FONT.mono} fontWeight="500" fontSize="10" letterSpacing="0.03em" fill={dir.muted} opacity={fadeIn(frame, at + 28, 16)}>BEL DIBUNYIKAN 09.02 · SETIAP 19 APRIL</text>
        </g>
      </svg>
    </div>
  );
}
