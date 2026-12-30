import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.muted} opacity={p}>SKEMA</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const RIVER = "M 296 130 C 250 160 248 184 294 204 C 342 226 372 246 326 276 C 272 310 152 322 86 360 L 622 360 C 600 324 560 296 500 276 C 436 254 384 234 426 206 C 468 176 404 158 340 130 Z";
const LEFT_BANK = "M 296 130 C 250 160 248 184 294 204 C 342 226 372 246 326 276 C 272 310 152 322 86 360";
const RIGHT_BANK = "M 340 130 C 404 158 468 176 426 206 C 384 234 436 254 500 276 C 560 296 600 324 622 360";
const FLOWS = [
  "M 312 134 C 284 158 284 178 320 198 C 360 220 380 240 342 262 C 300 286 210 302 156 344",
  "M 326 136 C 304 158 308 176 340 194 C 380 214 402 238 368 262 C 330 288 250 304 208 350",
  "M 316 162 C 298 180 320 194 356 210 C 400 230 430 252 396 278 C 360 304 290 320 252 350",
  "M 292 152 C 266 170 274 188 306 204 C 346 224 358 246 314 270 C 268 294 190 310 132 352",
];
const MARKERS: Array<{ x: number; y: number; yr?: string }> = [
  { x: 264, y: 160, yr: "1982" },
  { x: 284, y: 188 },
  { x: 332, y: 214 },
  { x: 346, y: 250 },
  { x: 272, y: 292 },
  { x: 172, y: 318 },
  { x: 410, y: 172 },
  { x: 452, y: 232, yr: "2001" },
  { x: 510, y: 276 },
  { x: 566, y: 312 },
];

export function GreenRiverRidgwayDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ramp = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const t = Math.max(0, frame - at);
  const pBank = ramp(at + 2, at + 40);
  const conf = Math.round(interpolate(frame, [at + 10, at + 56], [0, 71], clamp));
  const vialP = pop(at + 34);
  const vialGlow = 0.5 + 0.5 * Math.sin(t * 0.14);

  return (
    <Shell title="GREEN RIVER — KING COUNTY" dir={dir} w={w} h={h} at={at}>
      <circle cx="548" cy="74" r="34" fill={dir.accent2} opacity="0.10" />
      <circle cx="548" cy="74" r="20" fill={dir.ivory} opacity="0.9" />
      <circle cx="541" cy="68" r="4.5" fill="rgba(6,8,12,0.18)" />
      <circle cx="556" cy="80" r="3" fill="rgba(6,8,12,0.18)" />
      <circle cx="552" cy="63" r="2.2" fill="rgba(6,8,12,0.18)" />

      <text x="34" y="52" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.14em" fill={dir.accent2}>PENGAKUAN</text>
      <text x="32" y="96" fontFamily={FONT.serif} fontSize="40" fill={dir.danger}>{conf}</text>
      <text x="88" y="96" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.12em" fill={dir.accent2}>KALI</text>
      <text x="34" y="116" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.muted}>1982 – 2001</text>

      <path d={RIVER} fill={dir.accent2} opacity="0.11" />
      <path d={RIVER} fill="rgba(6,8,12,0.35)" />

      <path d="M244 132 L400 132" stroke={dir.accent} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M252 132 Q 323 104 394 132" fill="none" stroke={dir.accent} strokeWidth="2" />
      {[282, 306, 330, 354, 378].map((x) => {
        const y = 132 - 26 * (1 - Math.pow((x - 323) / 71, 2));
        return <line key={x} x1={x} y1={y} x2={x} y2="132" stroke={dir.accent} strokeWidth="1.2" opacity="0.8" />;
      })}
      <line x1="286" y1="132" x2="286" y2="150" stroke={dir.accent} strokeWidth="2.6" />
      <line x1="360" y1="132" x2="360" y2="150" stroke={dir.accent} strokeWidth="2.6" />
      <text x="322" y="120" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.accent2}>JEMBATAN</text>

      <path d={LEFT_BANK} fill="none" stroke={dir.accent2} strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pBank} />
      <path d={RIGHT_BANK} fill="none" stroke={dir.accent2} strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pBank} />
      {FLOWS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i === 1 ? dir.accent : dir.accent2} strokeWidth={i === 1 ? 2 : 1.5} strokeLinecap="round" strokeDasharray="9 15" strokeDashoffset={-t * 1.8 - i * 9} opacity={0.5 + i * 0.06} />
      ))}

      {MARKERS.map((m, i) => {
        const p = pop(at + 18 + i * 8);
        const col = m.yr ? dir.accent : dir.accent2;
        const ring = m.yr ? (t % 44) / 44 : 0;
        return (
          <g key={i} opacity={p}>
            {m.yr ? <circle cx={m.x} cy={m.y - 8} r={8 + ring * 16} fill="none" stroke={col} strokeWidth="1.4" opacity={(1 - ring) * 0.6} /> : null}
            <line x1={m.x} y1={m.y + 9} x2={m.x} y2={m.y - 4} stroke={col} strokeWidth="2" strokeLinecap="round" />
            <circle cx={m.x} cy={m.y - 8} r={m.yr ? 5.5 : 4} fill="rgba(6,8,12,0.9)" stroke={col} strokeWidth="2" />
            <circle cx={m.x} cy={m.y - 8} r={1.6} fill={col} />
            {m.yr === "1982" ? <text x={m.x - 12} y={m.y - 4} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={dir.accent}>1982</text> : null}
            {m.yr === "2001" ? <text x={m.x + 13} y={m.y - 4} fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={dir.accent}>2001</text> : null}
          </g>
        );
      })}

      <g opacity={vialP} transform={`translate(49 270) scale(${0.7 + vialP * 0.3}) translate(-49 -270)`}>
        <circle cx="49" cy="274" r="42" fill={dir.accent} opacity={0.1 + vialGlow * 0.09} />
        <rect x="34" y="222" width="30" height="13" rx="2" fill={dir.accent2} opacity="0.9" />
        <rect x="42" y="235" width="14" height="11" fill="rgba(6,8,12,0.85)" stroke={dir.accent2} strokeWidth="1.8" />
        <path d="M36 246 L64 246 L64 292 Q64 312 50 312 Q36 312 36 292 Z" fill="rgba(6,8,12,0.82)" stroke={dir.accent2} strokeWidth="2.2" />
        <path d="M39 279 L61 279 L61 292 Q61 308 50 308 Q39 308 39 292 Z" fill={dir.accent} opacity="0.55" />
        <path d="M44 252 Q56 258 44 264 Q56 270 44 276 Q56 282 44 288" fill="none" stroke={dir.danger} strokeWidth="1.8" />
        <path d="M56 252 Q44 258 56 264 Q44 270 56 276 Q44 282 56 288" fill="none" stroke={dir.accent2} strokeWidth="1.8" />
      </g>
      <text x="26" y="330" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent2} opacity={vialP}>VIAL DNA</text>
      <text x="26" y="344" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent} opacity={vialP}>2001</text>

      <text x="622" y="346" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.1em" fill={dir.muted}>BUKAN PETA AKURAT</text>
    </Shell>
  );
}


export const SvgAnimation = GreenRiverRidgwayDiagram;
