import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, FONT } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function drawProgress(frame: number, at: number, span = 45) {
  return interpolate(frame, [at, at + span], [0, 1], clamp);
}

function useUid(prefix: string) {
  return prefix + React.useId().replace(/[^a-zA-Z0-9]/g, "");
}

function cubic(t: number, a: number, b: number, c: number, d: number) {
  const m = 1 - t;
  return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d;
}

function routePoint(t: number) {
  if (t <= 0.5) {
    const u = t / 0.5;
    return { x: cubic(u, 150, 228, 300, 386), y: cubic(u, 154, 104, 156, 126) };
  }
  const u = (t - 0.5) / 0.5;
  return { x: cubic(u, 386, 452, 514, 570), y: cubic(u, 126, 103, 108, 124) };
}

function cablePoint(t: number) {
  const u = 1 - t;
  return {
    x: u * u * u * 84 + 3 * u * u * t * 84 + 3 * u * t * t * 144 + t * t * t * 176,
    y: u * u * u * 95 + 3 * u * u * t * 130 + 3 * u * t * t * 136 + t * t * t * 132,
  };
}

/** Tanda sudut tipis agar panel terasa seperti berkas/blueprint. */
function CornerTicks({ w, h, color = "rgba(244,240,232,0.45)", len = 12, inset = 6 }: {
  w: number; h: number; color?: string; len?: number; inset?: number;
}) {
  const x1 = inset, y1 = inset, x2 = w - inset, y2 = h - inset;
  return (
    <g fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="square">
      <path d={`M${x1} ${y1 + len} V${y1} H${x1 + len}`} />
      <path d={`M${x2 - len} ${y1} H${x2} V${y1 + len}`} />
      <path d={`M${x1} ${y2 - len} V${y2} H${x1 + len}`} />
      <path d={`M${x2 - len} ${y2} H${x2} V${y2 - len}`} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Denah abstrak rumah                                            */
/* ------------------------------------------------------------------ */

/** Denah abstrak rumah: diagram penjelas, bukan denah faktual lokasi. */
export function AbstractHousePlan({ at = 12, x = 0, y = 0, w = 380, h = 220 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useUid("house");
  const p = drawProgress(frame, at, 55);
  const q = interpolate(frame, [at + 34, at + 70], [0, 1], clamp);
  const line = (len: number, dash = p) => ({
    strokeDasharray: len, strokeDashoffset: len * (1 - dash),
  });
  const pulse = (frame >= at + 42 ? ((frame - at - 42) % 70) / 70 : 0);
  const pulse2 = (frame >= at + 42 ? ((frame - at - 42 + 35) % 70) / 70 : 0);
  const drop = spring({ frame: Math.max(0, frame - at - 30), fps, config: { damping: 10, stiffness: 180 } });
  const pinDrop = Math.min(1, drop);
  const scanY = 26 + ((frame * 1.7) % 206);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, pointerEvents: "none" }}>
      <svg viewBox="0 0 420 260" width="100%" height="100%">
        <defs>
          <pattern id={`${uid}h`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(244,240,232,0.22)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="1" y="1" width="418" height="258" fill="rgba(5,7,10,0.84)" stroke="rgba(244,240,232,0.22)" />
        <rect x="9" y="9" width="402" height="242" fill="none" stroke="rgba(244,240,232,0.07)" />
        <CornerTicks w={420} h={260} len={11} inset={16} color="rgba(217,180,74,0.55)" />

        {/* jalan lingkungan */}
        <rect x="10" y="211" width="400" height="27" fill="rgba(244,240,232,0.035)" />
        <line x1="18" y1="224" x2="402" y2="224" stroke="rgba(137,147,163,0.5)" strokeWidth="1.2" strokeDasharray="14 10" />
        <text x="16" y="250" fontFamily={FONT.mono} fontSize="8.4" letterSpacing="0.12em" fill="rgba(244,240,232,0.58)">
          DENAH ABSTRAK — BUKAN DENAH FAKTUAL
        </text>

        {/* batas kavling putus-putus */}
        <path
          d="M74 199 L92 82 L326 70 L360 190 Z"
          fill="rgba(137,147,163,0.06)" stroke="rgba(137,147,163,0.55)"
          strokeWidth="1.2" strokeDasharray="5 5"
          opacity={Math.min(1, p * 1.3)}
        />

        {/* pohon ilustratif */}
        <g opacity={Math.min(1, p * 1.5)} stroke="rgba(137,147,163,0.65)" strokeWidth="1.2" fill="none">
          <line x1="114" y1="150" x2="114" y2="164" />
          <circle cx="114" cy="134" r="14" fill="rgba(72,185,167,0.08)" />
          <circle cx="104" cy="140" r="8" />
          <line x1="334" y1="118" x2="334" y2="134" />
          <circle cx="334" cy="101" r="15" fill="rgba(72,185,167,0.08)" />
          <circle cx="345" cy="108" r="8" />
        </g>

        {/* badan rumah / denah: hanya bentuk ruang, tanpa label ruangan */}
        <g opacity="0.99">
          <path
            d="M132 190 L132 110 L216 70 L300 110 L300 190 Z"
            fill="rgba(244,240,232,0.045)" stroke={COLOR.ivory} strokeOpacity="0.86" strokeWidth="1.8"
            strokeLinejoin="round" {...line(500)}
          />
          <path
            d="M132 136 H300 M216 136 V190 M216 70 V136"
            fill="none" stroke={COLOR.ivory} strokeOpacity="0.55" strokeWidth="1.4"
            {...line(330, p)}
          />
          {/* dinding ganda tipis */}
          <path
            d="M136 187 V114 L216 77 L296 114 V187 Z"
            fill="none" stroke={COLOR.ivory} strokeOpacity="0.22" strokeWidth="5"
            strokeDasharray="1 8" opacity={Math.min(1, p * 1.4)}
          />
          {/* pintu: busur bukaan sederhana */}
          <path d="M252 136 A22 22 0 0 0 274 158" fill="none" stroke={COLOR.gold} strokeOpacity="0.75" strokeWidth="1.2"
            {...line(56, q)} />
          <path d="M216 160 A20 20 0 0 1 236 180" fill="none" stroke={COLOR.gold} strokeOpacity="0.55" strokeWidth="1.1"
            {...line(48, q)} />
        </g>

        {/* hatching dinding sisi kiri (dekorasi blueprint) */}
        <rect x="132" y="110" width="6" height="80" fill={`url(#${uid}h)`} opacity={Math.min(1, p * 1.2)} />

        {/* garis pindai blueprint */}
        <line x1="12" x2="408" y1={scanY} y2={scanY} stroke="rgba(217,180,74,0.16)" strokeWidth="1" />

        {/* pin lokasi */}
        <g opacity={Math.min(1, p * 1.6)}>
          <line x1="216" y1="132" x2="216" y2="170" stroke={COLOR.crimson} strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 3" />
          {frame >= at + 42 ? (
            <>
              <circle cx="216" cy="132" r={12 + pulse * 22} fill="none" stroke={COLOR.crimson} strokeOpacity={(1 - pulse) * 0.55} strokeWidth="1.3" />
              <circle cx="216" cy="132" r={12 + pulse2 * 22} fill="none" stroke={COLOR.crimson} strokeOpacity={(1 - pulse2) * 0.32} strokeWidth="1.1" />
            </>
          ) : null}
          <g transform={`translate(0 ${(1 - pinDrop) * -26})`} opacity={pinDrop}>
            <circle cx="216" cy="132" r="15" fill={COLOR.crimson} fillOpacity="0.2" stroke={COLOR.crimson} strokeOpacity="0.7" strokeWidth="1.3" />
            <path d="M216 119 C209 119 204 124 204 131 C204 140 216 150 216 150 C216 150 228 140 228 131 C228 124 223 119 216 119 Z"
              fill={COLOR.crimson} />
            <circle cx="216" cy="131" r="4.6" fill={COLOR.inkDeep} />
          </g>
        </g>

        {/* callout lokasi */}
        <g opacity={Math.min(1, q * 1.2)}>
          <path d="M248 43 L268 43 L243 113" fill="none" stroke={COLOR.gold} strokeOpacity="0.65" strokeWidth="1.1" />
          <rect x="262" y="22" width="140" height="48" fill="rgba(6,8,12,0.92)" stroke={COLOR.gold} strokeOpacity="0.75" />
          <rect x="262" y="22" width="4" height="48" fill={COLOR.crimson} />
          <text x="276" y="42" fontFamily={FONT.mono} fontSize="12" fontWeight="700" letterSpacing="0.12em" fill={COLOR.ivory}>
            DUREN TIGA
          </text>
          <text x="276" y="57" fontFamily={FONT.mono} fontSize="7.6" letterSpacing="0.11em" fill={COLOR.slate}>
            PIN LOKASI — ILUSTRASI
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Peta skematis Magelang → Jakarta                              */
/* ------------------------------------------------------------------ */

/** Peta skematis sederhana Magelang → Jakarta dengan rute yang digambar bertahap. */
export function RouteMap({ at = 10, x = 0, y = 0, w = 660, h = 240 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const uid = useUid("route");
  const p = drawProgress(frame, at, 75);
  const q = interpolate(frame, [at + 50, at + 90], [0, 1], clamp);
  const line = (len: number, dash = p) => ({
    strokeDasharray: len, strokeDashoffset: len * (1 - dash),
  });
  const pulse = (frame >= at + 60 ? ((frame - at - 60) % 66) / 66 : 0);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 680 270" width="100%" height="100%">
        <defs>
          <pattern id={`${uid}g`} width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M34 0H0V34" fill="none" stroke="rgba(244,240,232,0.06)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="1" y="1" width="678" height="268" fill="rgba(5,7,10,0.84)" stroke="rgba(244,240,232,0.22)" />
        <rect x="1" y="1" width="678" height="268" fill={`url(#${uid}g)`} />
        <CornerTicks w={680} h={270} len={12} inset={14} color="rgba(217,180,74,0.55)" />

        <text x="22" y="30" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.16em" fill={COLOR.slate}>
          RUTE PERJALANAN — SKEMATIS
        </text>
        <text x="658" y="30" textAnchor="end" fontFamily={FONT.mono} fontSize="9" fontWeight="700" letterSpacing="0.12em" fill={COLOR.gold}>
          7 → 8 JULI 2022
        </text>

        {/* garis laut dekoratif */}
        <g fill="none" stroke="rgba(137,147,163,0.32)" strokeWidth="1.1" strokeLinecap="round">
          <path d="M28 48 q12 -8 24 0 t24 0 t24 0" />
          <path d="M314 44 q12 -8 24 0 t24 0" />
          <path d="M566 48 q12 -8 24 0 t24 0 t24 0" />
        </g>

        {/* daratan skematis */}
        <path
          d="M18 152 C88 100 158 122 238 112 C330 100 416 88 552 96 C604 99 642 116 662 138 L662 216 C594 202 506 210 424 202 C324 192 232 214 142 206 C92 202 48 190 18 178 Z"
          fill="rgba(137,147,163,0.11)" stroke="rgba(137,147,163,0.5)" strokeWidth="1.3"
          opacity={Math.min(1, p * 1.5)}
        />

        {/* pegunungan dekat Magelang */}
        <g fill="none" stroke="rgba(244,240,232,0.42)" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M52 146 L82 108 L112 146" />
          <path d="M88 152 L122 102 L158 152" />
          <path d="M138 154 L166 120 L196 154" />
          <path d="M74 134 L82 126 L92 134" strokeOpacity="0.45" />
          <path d="M112 130 L122 116 L133 130" strokeOpacity="0.45" />
        </g>

        {/* blok kota Jakarta */}
        <g fill="rgba(217,180,74,0.08)" stroke="rgba(217,180,74,0.5)" strokeWidth="1">
          <rect x="528" y="106" width="12" height="24" />
          <rect x="544" y="98" width="14" height="32" />
          <rect x="562" y="108" width="10" height="22" />
          <rect x="576" y="104" width="18" height="26" />
          <rect x="598" y="112" width="12" height="18" />
          <rect x="614" y="108" width="10" height="22" />
        </g>

        {/* garis rute bawah (tebal tipis) + rute utama */}
        <path
          d="M150 154 C228 104 300 156 386 126 C452 103 514 108 570 124"
          fill="none" stroke={COLOR.gold} strokeOpacity="0.16" strokeWidth="10" strokeLinecap="round"
          opacity={Math.min(1, p * 1.2)}
        />
        <path
          d="M150 154 C228 104 300 156 386 126 C452 103 514 108 570 124"
          fill="none" stroke={COLOR.gold} strokeWidth="3" strokeLinecap="round"
          {...line(470)}
        />
        {/* penanda arah di ujung rute */}
        <g opacity={Math.min(1, q * 1.3)}>
          <path d="M558 115 L574 124 L557 133 Z" fill={COLOR.gold} />
        </g>

        {/* penanda bergerak sepanjang rute */}
        {p > 0.02 && p < 0.999 ? (
          <g>
            {[0.06, 0.12].map((d) => {
              const tp = Math.max(0, p - d);
              const pt = routePoint(tp);
              return (
                <circle key={d} cx={pt.x} cy={pt.y} r={d === 0.06 ? 4 : 2.5}
                  fill={COLOR.gold} fillOpacity={d === 0.06 ? 0.4 : 0.18} />
              );
            })}
            {(() => {
              const pt = routePoint(p);
              return (
                <>
                  <circle cx={pt.x} cy={pt.y} r="12" fill={COLOR.gold} fillOpacity="0.18" />
                  <circle cx={pt.x} cy={pt.y} r="6" fill={COLOR.gold} stroke={COLOR.inkDeep} strokeWidth="1.4" />
                </>
              );
            })()}
          </g>
        ) : null}

        {/* titik kota asal */}
        <g opacity={Math.min(1, p * 1.6)}>
          <circle cx="150" cy="154" r="15" fill="none" stroke={COLOR.gold} strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="150" cy="154" r="8" fill={COLOR.gold} />
          <circle cx="150" cy="154" r="3" fill={COLOR.inkDeep} />
          <text x="92" y="184" fontFamily={FONT.mono} fontSize="15" fontWeight="700" letterSpacing="0.12em" fill={COLOR.gold}>
            MAGELANG
          </text>
          <text x="92" y="200" fontFamily={FONT.mono} fontSize="8.6" letterSpacing="0.1em" fill={COLOR.slate}>
            7 JULI 2022 · TITIK AWAL
          </text>
        </g>

        {/* titik kota tujuan */}
        <g opacity={Math.min(1, q * 1.3)}>
          {frame >= at + 60 ? (
            <circle cx="570" cy="124" r={14 + pulse * 20} fill="none" stroke={COLOR.crimson} strokeOpacity={(1 - pulse) * 0.55} strokeWidth="1.3" />
          ) : null}
          <circle cx="570" cy="124" r="15" fill="none" stroke={COLOR.crimson} strokeOpacity="0.4" strokeWidth="1.2" />
          <circle cx="570" cy="124" r="8" fill={COLOR.crimson} />
          <circle cx="570" cy="124" r="3" fill={COLOR.inkDeep} />
          <text x="570" y="174" textAnchor="middle" fontFamily={FONT.mono} fontSize="15" fontWeight="700" letterSpacing="0.12em" fill={COLOR.crimson}>
            JAKARTA
          </text>
          <text x="570" y="190" textAnchor="middle" fontFamily={FONT.mono} fontSize="8.6" letterSpacing="0.1em" fill={COLOR.slate}>
            8 JULI 2022 · DUREN TIGA
          </text>
        </g>

        <text x="22" y="254" fontFamily={FONT.mono} fontSize="8.4" letterSpacing="0.12em" fill="rgba(137,147,163,0.85)">
          PETA SKEMATIS — BUKAN SKALA
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Diagram ruang tamu abstrak                                     */
/* ------------------------------------------------------------------ */

/** Diagram ruang tamu abstrak: tanpa orang, tanpa lintasan peluru, tanpa detail tak terverifikasi. */
export function RoomDiagram({ at = 10, x = 0, y = 0, w = 360, h = 200, hallAt, wallAt }: {
  at?: number; x?: number; y?: number; w?: number; h?: number; hallAt?: number; wallAt?: number;
}) {
  const frame = useCurrentFrame();
  const uid = useUid("room");
  const p = drawProgress(frame, at, 55);
  const q = interpolate(frame, [at + 30, at + 62], [0, 1], clamp);
  const hallCue = hallAt ?? at + 30;
  const wallCue = wallAt ?? at + 66;
  const hallP = interpolate(frame, [hallCue, hallCue + 16], [0, 1], clamp);
  const wallP = interpolate(frame, [wallCue, wallCue + 14], [0, 1], clamp);
  const hallBeat = Math.sin(frame * 0.14) * 0.5 + 0.5;
  const wallBeat = ((frame - wallCue + 2000) % 54) / 54;
  const line = (len: number, dash = p) => ({
    strokeDasharray: len, strokeDashoffset: len * (1 - dash),
  });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 380 240" width="100%" height="100%">
        <defs>
          <pattern id={`${uid}g`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(244,240,232,0.055)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="1" y="1" width="378" height="238" fill="rgba(5,7,10,0.88)" stroke="rgba(244,240,232,0.22)" />
        <rect x="1" y="1" width="378" height="238" fill={`url(#${uid}g)`} />
        <CornerTicks w={380} h={240} len={10} inset={12} color="rgba(217,180,74,0.55)" />

        <text x="16" y="24" fontFamily={FONT.mono} fontSize="8.6" fontWeight="700" letterSpacing="0.16em" fill={COLOR.gold}>
          DENAH RUMAH DINAS — ABSTRAK
        </text>

        {/* dinding luar */}
        <g fill="none" stroke={COLOR.ivory} strokeLinejoin="round" {...line(1000)}>
          <rect x="38" y="40" width="304" height="156" strokeOpacity="0.86" strokeWidth="2.4" />
          <rect x="44" y="46" width="292" height="144" strokeOpacity="0.2" strokeWidth="1" />
        </g>

        {/* partisi dalam */}
        <g fill="none" stroke={COLOR.ivory} strokeOpacity="0.56" strokeWidth="1.6" {...line(460, q)}>
          <path d="M252 40 V116" />
          <path d="M252 152 V196" />
          <path d="M252 116 H342" />
          <path d="M252 152 H342" />
        </g>

        {/* busur pintu */}
        <g fill="none" stroke={COLOR.gold} strokeOpacity="0.72" strokeWidth="1.1" {...line(90, q)}>
          <path d="M252 56 A18 18 0 0 0 270 74" />
          <path d="M252 176 A16 16 0 0 1 268 192" />
          <path d="M102 196 A18 18 0 0 1 120 178" />
        </g>

        {/* sorotan ruang tamu */}
        <g opacity={hallP}>
          <rect x="50" y="52" width="196" height="138" fill="rgba(217,180,74,0.07)" stroke={COLOR.gold} strokeOpacity={0.5 + hallBeat * 0.35} strokeWidth="1.4" strokeDasharray="6 5" />
          <text x="62" y="70" fontFamily={FONT.mono} fontSize="10" fontWeight="700" letterSpacing="0.14em" fill={COLOR.gold}>
            RUANG TAMU
          </text>
        </g>

        {/* penanda temuan putusan: titik dinding */}
        <g opacity={wallP}>
          <rect x="238" y="92" width="15" height="56" fill="rgba(216,59,75,0.16)" stroke={COLOR.crimson} strokeWidth="2.2" strokeDasharray="4 3" />
          {frame >= wallCue ? (
            <circle cx="245" cy="120" r={8 + wallBeat * 12} fill="none" stroke={COLOR.crimson} strokeOpacity={(1 - wallBeat) * 0.6} strokeWidth="1.4" />
          ) : null}
          <circle cx="245" cy="120" r="4.2" fill={COLOR.crimson} />
          <line x1="236" y1="106" x2="226" y2="100" stroke={COLOR.crimson} strokeOpacity="0.55" strokeWidth="1" />
          <text x="222" y="92" textAnchor="end" fontFamily={FONT.mono} fontSize="8.4" fontWeight="700" letterSpacing="0.12em" fill={COLOR.crimson}>
            DINDING
          </text>
          <text x="222" y="103" textAnchor="end" fontFamily={FONT.mono} fontSize="6.4" letterSpacing="0.09em" fill={COLOR.slate}>
            TEMUAN PUTUSAN
          </text>
        </g>

        {/* furnitur abstrak: sofa L, meja, konsol */}
        <g fill="none" stroke={COLOR.ivory} strokeOpacity="0.58" strokeWidth="1.3">
          <rect x="68" y="150" width="104" height="22" rx="3" fill="rgba(244,240,232,0.045)" />
          <rect x="68" y="116" width="22" height="56" rx="3" fill="rgba(244,240,232,0.045)" />
          <line x1="96" y1="150" x2="96" y2="172" strokeOpacity="0.35" />
          <line x1="126" y1="150" x2="126" y2="172" strokeOpacity="0.35" />
          <line x1="156" y1="150" x2="156" y2="172" strokeOpacity="0.35" />
          <ellipse cx="136" cy="112" rx="30" ry="14" fill="rgba(244,240,232,0.04)" />
          <ellipse cx="136" cy="112" rx="19" ry="8" strokeOpacity="0.35" />
          <rect x="208" y="158" width="26" height="18" rx="2" />
          <line x1="212" y1="168" x2="230" y2="168" strokeOpacity="0.35" />
        </g>

        {/* ruang kanan: garis tangga / ruang lain */}
        <g fill="none" stroke={COLOR.slate} strokeOpacity="0.62" strokeWidth="1.2" {...line(180, q)}>
          <path d="M264 58 H328 M264 68 H328 M264 78 H328 M264 88 H328 M264 98 H328" />
          <rect x="264" y="164" width="24" height="18" />
          <circle cx="312" cy="172" r="11" />
          <path d="M276 164 V182 M288 164 V182" strokeOpacity="0.38" />
        </g>

        <text x="16" y="226" fontFamily={FONT.mono} fontSize="8.3" letterSpacing="0.11em" fill="rgba(244,240,232,0.64)">
          DIAGRAM ABSTRAK — TANPA POSISI ORANG / LINTASAN
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Ikon kamera + DVR                                              */
/* ------------------------------------------------------------------ */

/** Ikon kamera + DVR. Bukan tampilan CCTV fiktif, tanpa timestamp palsu. */
export function CctvDiagram({ at = 10, x = 0, y = 0, w = 400, h = 240, replaceAt }: {
  at?: number; x?: number; y?: number; w?: number; h?: number; replaceAt?: number;
}) {
  const frame = useCurrentFrame();
  const uid = useUid("cctv");
  const p = drawProgress(frame, at, 52);
  const q = interpolate(frame, [at + 30, at + 66], [0, 0.999], clamp);
  const swap = replaceAt ?? at + 62;
  const repl = interpolate(frame, [swap, swap + 20], [0, 1], clamp);
  const markerX = 82 + (236 - 82) * repl;
  const recOn = Math.floor(frame / 10) % 2 === 0;
  const scan = Math.sin(frame * 0.07) * 13;
  const cableDots = [0, 0.33, 0.66].map((off) => ((frame - at) / 55 + off) % 1);
  const line = (len: number, dash = p) => ({
    strokeDasharray: len, strokeDashoffset: len * (1 - dash),
  });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 320 234" width="100%" height="100%">
        <defs>
          <pattern id={`${uid}g`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(244,240,232,0.055)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="1" y="1" width="318" height="232" fill="rgba(5,7,10,0.86)" stroke="rgba(244,240,232,0.2)" />
        <rect x="1" y="1" width="318" height="232" fill={`url(#${uid}g)`} />
        <CornerTicks w={320} h={234} len={10} inset={12} color="rgba(217,180,74,0.55)" />

        <text x="16" y="23" fontFamily={FONT.mono} fontSize="8.4" fontWeight="700" letterSpacing="0.15em" fill={COLOR.gold}>
          KAMERA → DVR
        </text>

        {/* kamera */}
        <g fill="none" stroke={COLOR.ivory} strokeOpacity="0.86" strokeWidth="1.8" strokeLinejoin="round" {...line(600)}>
          <rect x="20" y="44" width="10" height="34" rx="1.5" fill="rgba(244,240,232,0.06)" />
          <path d="M30 56 H44" />
          <rect x="42" y="38" width="78" height="40" rx="4" fill="rgba(244,240,232,0.04)" />
          <path d="M120 46 L144 34 V82 L120 70 Z" fill="rgba(244,240,232,0.04)" />
          <line x1="62" y1="78" x2="62" y2="94" />
          <line x1="46" y1="94" x2="78" y2="94" />
          <circle cx="82" cy="58" r="13" strokeOpacity="0.55" />
          <circle cx="82" cy="58" r="7" strokeOpacity="0.8" />
        </g>
        <g opacity={Math.min(1, p * 1.6)}>
          <circle cx="82" cy="58" r="2.4" fill={COLOR.teal} />
          <circle cx="52" cy="48" r="2.8" fill={COLOR.crimson} opacity={recOn ? 1 : 0.25} />
          <path d="M144 58 L224 30 L224 86 Z" fill="rgba(217,180,74,0.07)" transform={`rotate(${scan} 144 58)`} />
          <line x1="144" y1="58" x2="224" y2="58" stroke={COLOR.gold} strokeOpacity="0.35" strokeWidth="1.1" strokeDasharray="4 4" transform={`rotate(${scan} 144 58)`} />
          <text x="42" y="116" fontFamily={FONT.mono} fontSize="7.8" letterSpacing="0.14em" fill={COLOR.slate}>
            KAMERA POS
          </text>
        </g>

        {/* kabel dari kamera ke DVR */}
        <path
          d="M84 95 C84 130 144 136 176 132"
          fill="none" stroke={COLOR.gold} strokeOpacity="0.8" strokeWidth="1.7"
          {...line(130, q)}
        />
        {frame >= at + 16 ? cableDots.map((t, i) => {
          const pt = cablePoint(t);
          return <circle key={i} cx={pt.x} cy={pt.y} r={i === 0 ? 3.4 : 2.4} fill={COLOR.gold} fillOpacity={0.85 - i * 0.25} />;
        }) : null}

        {/* unit DVR */}
        <g fill="none" stroke={COLOR.ivory} strokeOpacity="0.86" strokeWidth="1.8" strokeLinejoin="round" {...line(760)}>
          <rect x="176" y="100" width="124" height="74" rx="4" fill="rgba(244,240,232,0.04)" />
          <line x1="176" y1="120" x2="300" y2="120" />
          <rect x="186" y="130" width="40" height="14" strokeOpacity="0.55" />
          <rect x="186" y="150" width="40" height="14" strokeOpacity="0.55" />
          <path d="M238 134 H288 M238 142 H288 M238 152 H288 M238 160 H288" strokeOpacity="0.35" strokeWidth="1.2" />
          <rect x="230" y="130" width="6" height="34" strokeOpacity="0.35" strokeWidth="1" />
        </g>
        <g opacity={Math.min(1, p * 1.6)}>
          <text x="300" y="94" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fontWeight="700" letterSpacing="0.16em" fill={COLOR.gold}>
            DVR
          </text>
          <circle cx="280" cy="110" r="2.6" fill={COLOR.gold} opacity={recOn ? 1 : 0.3} />
          <circle cx="289" cy="110" r="2.6" fill={COLOR.crimson} opacity={recOn ? 0.3 : 1} />
          <path d="M236 126 h46" stroke={COLOR.gold} strokeWidth="1.4" strokeDasharray="2 4" />
        </g>

        {/* garis waktu penggantian */}
        <g opacity={Math.min(1, q * 1.3)}>
          <line x1="30" y1="196" x2="292" y2="196" stroke="rgba(137,147,163,0.55)" strokeWidth="1.2" />
          <line x1="30" y1="196" x2={markerX} y2="196" stroke={COLOR.crimson} strokeWidth="2" />
          <circle cx="82" cy="196" r="4.4" fill={COLOR.slate} />
          <circle cx="236" cy="196" r="6" fill={COLOR.crimson} opacity={0.25 + repl * 0.75} />
          <circle cx="236" cy="196" r={11 + repl * 3} fill="none" stroke={COLOR.crimson} strokeOpacity={repl > 0.6 ? 0.55 : 0.18} />
          <circle cx={markerX} cy="196" r="5" fill={COLOR.crimson} fillOpacity={repl > 0.02 && repl < 0.98 ? 1 : 0} />
          <text x="82" y="215" textAnchor="middle" fontFamily={FONT.mono} fontSize="8.2" letterSpacing="0.08em" fill={COLOR.slate}>
            8 JUL
          </text>
          <text x="236" y="215" textAnchor="middle" fontFamily={FONT.mono} fontSize="8.2" fontWeight="700" letterSpacing="0.08em" fill={COLOR.crimson}>
            9 JUL · DIGANTI
          </text>
        </g>

        <text x="16" y="228" fontFamily={FONT.mono} fontSize="7.8" letterSpacing="0.09em" fill="rgba(244,240,232,0.66)">
          ILUSTRASI CCTV — BUKAN REKAMAN DUREN TIGA
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 06 — Skema temuan forensik non-grafis                               */
/* ------------------------------------------------------------------ */

/** Skema angka temuan forensik: non-grafis, tanpa tubuh, tanpa posisi luka. */
export function ForensicDiagram({ at = 10, x = 0, y = 0, w = 280, h = 340 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const uid = useUid("for");
  const base = interpolate(frame, [at, at + 16], [0, 1], clamp);
  const cardIn = (i: number) => interpolate(frame, [at + i * 8, at + i * 8 + 16], [0, 1], clamp);
  const ink = COLOR.paperInk;
  const soft = "rgba(26,23,18,0.58)";
  const faint = "rgba(26,23,18,0.16)";
  const cards = [
    { label: "5 LUKA MASUK", sub: "arah masuk · skema", accent: COLOR.crimson },
    { label: "4 LUKA KELUAR", sub: "arah keluar · skema", accent: COLOR.gold },
    { label: "1 PELURU BERSARANG", sub: "proyektil tertinggal", accent: COLOR.crimson },
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 280 340" width="100%" height="100%">
        <rect x="1" y="1" width="278" height="338" fill="rgba(26,23,18,0.035)" stroke={faint} />
        <CornerTicks w={280} h={340} len={10} inset={10} color="rgba(26,23,18,0.35)" />
        <g opacity={base}>
          <text x="16" y="24" fontFamily={FONT.mono} fontSize="8.5" fontWeight="700" letterSpacing="0.16em" fill={soft}>
            SKEMA TEMUAN
          </text>
          <text x="264" y="24" textAnchor="end" fontFamily={FONT.mono} fontSize="7.6" letterSpacing="0.1em" fill={soft}>
            NON-GRAFIS
          </text>
        </g>

        {cards.map((c, i) => {
          const cy = 38 + i * 88;
          const op = cardIn(i);
          const ip = interpolate(frame, [at + i * 8 + 8, at + i * 8 + 28], [0, 1], clamp);
          const beat = ((frame - at + 600) % 54) / 54;
          return (
            <g key={c.label} opacity={op} transform={`translate(${(1 - op) * 10} 0)`}>
              <rect x="14" y={cy} width="252" height="78" fill="rgba(232,225,210,0.55)" stroke={faint} />
              <rect x="14" y={cy} width="5" height="78" fill={c.accent} />

              {i === 0 ? (
                <g opacity={ip} transform={`translate(48 ${cy + 43}) scale(${0.6 + 0.4 * ip}) translate(-48 -${cy + 43})`}>
                  <circle cx="48" cy={cy + 43} r="14" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="1.4" />
                  {[0, 1, 2, 3, 4].map((k) => {
                    const deg = -90 + k * 72;
                    const rad = (deg * Math.PI) / 180;
                    const x1 = 48 + Math.cos(rad) * 31;
                    const y1 = cy + 43 + Math.sin(rad) * 31;
                    const x2 = 48 + Math.cos(rad) * 21;
                    const y2 = cy + 43 + Math.sin(rad) * 21;
                    const hx = 48 + Math.cos(rad) * 25;
                    const hy = cy + 43 + Math.sin(rad) * 25;
                    const px = Math.cos(rad + Math.PI / 2) * 4;
                    const py = Math.sin(rad + Math.PI / 2) * 4;
                    return (
                      <g key={`a${k}`}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.accent} strokeWidth="1.8" strokeLinecap="round" />
                        <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={c.accent} />
                      </g>
                    );
                  })}
                </g>
              ) : null}

              {i === 1 ? (
                <g opacity={ip} transform={`translate(48 ${cy + 43}) scale(${0.6 + 0.4 * ip}) translate(-48 -${cy + 43})`}>
                  <circle cx="48" cy={cy + 43} r="10" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="1.4" />
                  {[0, 1, 2, 3].map((k) => {
                    const deg = -45 + k * 90;
                    const rad = (deg * Math.PI) / 180;
                    const x1 = 48 + Math.cos(rad) * 17;
                    const y1 = cy + 43 + Math.sin(rad) * 17;
                    const x2 = 48 + Math.cos(rad) * 30;
                    const y2 = cy + 43 + Math.sin(rad) * 30;
                    const hx = 48 + Math.cos(rad) * 25;
                    const hy = cy + 43 + Math.sin(rad) * 25;
                    const px = Math.cos(rad + Math.PI / 2) * 4;
                    const py = Math.sin(rad + Math.PI / 2) * 4;
                    return (
                      <g key={`b${k}`}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.accent} strokeWidth="1.8" strokeLinecap="round" />
                        <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={c.accent} />
                      </g>
                    );
                  })}
                </g>
              ) : null}

              {i === 2 ? (
                <g opacity={ip} transform={`translate(48 ${cy + 43}) scale(${0.6 + 0.4 * ip}) translate(-48 -${cy + 43})`}>
                  <circle cx="48" cy={cy + 43} r={21 + beat * 12} fill="none" stroke={c.accent} strokeOpacity={(1 - beat) * 0.45} strokeWidth="1.4" />
                  <circle cx="48" cy={cy + 43} r="21" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="1.4" />
                  <circle cx="48" cy={cy + 43} r="15" fill="none" stroke={c.accent} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path
                    d={`M48 ${cy + 28} C54 ${cy + 28} 57 ${cy + 34} 57 ${cy + 41} V${cy + 50} C57 ${cy + 55} 53 ${cy + 58} 48 ${cy + 58} C43 ${cy + 58} 39 ${cy + 55} 39 ${cy + 50} V${cy + 41} C39 ${cy + 34} 42 ${cy + 28} 48 ${cy + 28} Z`}
                    fill={c.accent} fillOpacity="0.82" stroke={ink} strokeWidth="1.2"
                  />
                  <line x1="40" y1={cy + 43} x2="56" y2={cy + 43} stroke="rgba(232,225,210,0.7)" strokeWidth="1.2" />
                </g>
              ) : null}

              <text x="96" y={cy + 36} fontFamily={FONT.mono} fontSize="10.2" fontWeight="700" letterSpacing="0.09em" fill={ink}>
                {c.label}
              </text>
              <text x="96" y={cy + 52} fontFamily={FONT.mono} fontSize="7.8" letterSpacing="0.06em" fill={soft}>
                {c.sub}
              </text>
            </g>
          );
        })}

        <g opacity={base}>
          <line x1="16" y1="306" x2="264" y2="306" stroke={faint} strokeWidth="1" />
          <text x="16" y="324" fontFamily={FONT.mono} fontSize="7.8" letterSpacing="0.08em" fill={soft}>
            BUKAN FOTO JENAZAH — BUKAN POSISI LUKA
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 06 — Timbangan keadilan (kartu putusan PN)                          */
/* ------------------------------------------------------------------ */

export function ScalesOfJustice({ at = 10, x = 0, y = 0, w = 230, h = 230 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const p = drawProgress(frame, at, 58);
  const q = interpolate(frame, [at + 24, at + 62], [0, 1], clamp);
  const swayIn = interpolate(frame, [at + 34, at + 70], [0, 1], clamp);
  const angle = Math.sin((frame - at) * 0.055) * 3.4 * swayIn;
  const ink = COLOR.paperInk;
  const line = (len: number, dash = p) => ({
    strokeDasharray: len, strokeDashoffset: len * (1 - dash),
  });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 220 220" width="100%" height="100%">
        <circle cx="110" cy="110" r="94" fill="none" stroke="rgba(26,23,18,0.14)" strokeWidth="1" strokeDasharray="4 5" />
        <circle cx="110" cy="110" r="82" fill="none" stroke="rgba(26,23,18,0.08)" strokeWidth="1" />
        <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* tiang dan penyangga */}
          <g strokeWidth="3.2" {...line(220)}>
            <line x1="110" y1="34" x2="110" y2="174" />
            <path d="M84 186 H136 M92 178 H128" />
          </g>
          <g opacity={Math.min(1, q * 1.4)}>
            <circle cx="110" cy="28" r="6" fill={COLOR.gold} stroke={ink} strokeWidth="1.6" />
          </g>
          {/* palang, rantai, dan mangkuk bergoyang halus */}
          <g transform={`rotate(${angle} 110 56)`} opacity={Math.min(1, q * 1.4)}>
            <g strokeWidth="3.2"><path d="M44 56 H176" /></g>
            <circle cx="110" cy="56" r="5" fill={COLOR.paper} strokeWidth="1.8" />
            <g strokeWidth="1.5" stroke={ink} {...line(180, q)}>
              <path d="M46 58 L28 106 M46 58 L64 106" strokeOpacity="0.75" />
              <path d="M22 106 H70 C66 126 54 134 46 134 C38 134 26 126 22 106 Z" fill="rgba(26,23,18,0.06)" />
              <path d="M178 58 L160 106 M178 58 L196 106" strokeOpacity="0.75" />
              <path d="M154 106 H202 C198 126 186 134 178 134 C170 134 158 126 154 106 Z" fill="rgba(26,23,18,0.06)" />
            </g>
          </g>
          {/* aksen kecil di poros */}
          <rect x="104" y="70" width="12" height="20" fill={COLOR.crimson} stroke="none" opacity={Math.min(1, q * 1.3)} />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 07 — Alur kasasi PN → PT → MA                                       */
/* ------------------------------------------------------------------ */

export function CassationPath({ at = 10, x = 0, y = 0, w = 660, h = 132 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const p0 = interpolate(frame, [at, at + 14], [0, 1], clamp);
  const p1 = interpolate(frame, [at + 8, at + 22], [0, 1], clamp);
  const p2 = interpolate(frame, [at + 18, at + 34], [0, 1], clamp);
  const lineP = interpolate(frame, [at + 4, at + 34], [0, 1], clamp);
  const pulse = Math.sin(frame * 0.12) * 0.5 + 0.5;
  const travel = interpolate(frame, [at + 2, at + 44], [0, 1], clamp);
  const arrow = (x1: number, x2: number, dash: number) => (
    <g opacity={dash > 0.02 ? 1 : 0}>
      <line x1={x1} y1="66" x2={x1 + (x2 - x1) * dash} y2="66" stroke={COLOR.gold} strokeWidth="2" />
      <polygon
        points={`${x1 + (x2 - x1) * dash},66 ${x1 + (x2 - x1) * dash - 8},61 ${x1 + (x2 - x1) * dash - 8},71`}
        fill={COLOR.gold}
      />
    </g>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 680 132" width="100%" height="100%">
        <rect x="1" y="1" width="678" height="130" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.16)" />
        <CornerTicks w={680} h={132} len={9} inset={9} color="rgba(244,240,232,0.35)" />

        <g opacity={p0} transform={`translate(${(1 - p0) * -8} 0)`}>
          <rect x="14" y="36" width="148" height="62" fill="rgba(10,13,18,0.7)" stroke="rgba(244,240,232,0.24)" />
          <text x="24" y="54" fontFamily={FONT.mono} fontSize="7.6" letterSpacing="0.14em" fill={COLOR.slate}>TINGKAT PERTAMA</text>
          <text x="24" y="74" fontFamily={FONT.mono} fontSize="14" fontWeight="700" letterSpacing="0.06em" fill={COLOR.ivory}>PN JAKSEL</text>
          <text x="24" y="89" fontFamily={FONT.mono} fontSize="8" letterSpacing="0.08em" fill={COLOR.slate}>13 FEB 2023</text>
        </g>

        {arrow(164, 212, lineP)}

        <g opacity={p1} transform={`translate(${(1 - p1) * -8} 0)`}>
          <rect x="218" y="36" width="148" height="62" fill="rgba(10,13,18,0.7)" stroke="rgba(244,240,232,0.24)" />
          <text x="228" y="54" fontFamily={FONT.mono} fontSize="7.6" letterSpacing="0.14em" fill={COLOR.slate}>BANDING</text>
          <text x="228" y="74" fontFamily={FONT.mono} fontSize="14" fontWeight="700" letterSpacing="0.06em" fill={COLOR.ivory}>PT DKI</text>
          <text x="228" y="89" fontFamily={FONT.mono} fontSize="8" letterSpacing="0.08em" fill={COLOR.slate}>DIPERKUAT / DIUBAH</text>
        </g>

        {arrow(368, 416, lineP)}

        {travel > 0 && travel < 0.999 ? (
          <circle cx={14 + travel * 650} cy="66" r="5" fill={COLOR.gold} fillOpacity="0.9" />
        ) : null}

        <g opacity={p2} transform={`translate(${(1 - p2) * 10} 0)`}>
          <rect x="416" y="24" width="254" height="86" fill="none" stroke={COLOR.crimson} strokeOpacity={0.1 + pulse * 0.22} strokeWidth="2" />
          <rect x="422" y="30" width="242" height="74" fill="rgba(216,59,75,0.16)" stroke={COLOR.crimson} strokeWidth="1.4" />
          <rect x="422" y="30" width="5" height="74" fill={COLOR.gold} />
          <text x="438" y="50" fontFamily={FONT.mono} fontSize="7.8" fontWeight="700" letterSpacing="0.14em" fill={COLOR.gold}>
            KASASI — MAHKAMAH AGUNG
          </text>
          <text x="438" y="74" fontFamily={FONT.mono} fontSize="17" fontWeight="700" letterSpacing="0.06em" fill={COLOR.ivory}>
            MAHKAMAH AGUNG
          </text>
          <text x="438" y="91" fontFamily={FONT.mono} fontSize="8.4" letterSpacing="0.08em" fill={COLOR.slate}>
            8 AGUSTUS 2023 · PUTUSAN BERUBAH
          </text>
          {/* ikon gedung MA */}
          <g fill="none" stroke={COLOR.gold} strokeOpacity="0.8" strokeWidth="1.2" transform="translate(618 42)">
            <path d="M0 30 H34 M4 30 V14 M12 30 V14 M22 30 V14 M30 30 V14 M0 14 L17 4 L34 14 Z" />
            <line x1="17" y1="14" x2="17" y2="30" />
          </g>
        </g>

        <text x="14" y="120" fontFamily={FONT.mono} fontSize="8" letterSpacing="0.11em" fill="rgba(137,147,163,0.85)">
          ALUR PERKARA — SKEMATIS
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 07b — Enam mantan anak buah                                         */
/* ------------------------------------------------------------------ */

export function SixPeopleDiagram({ at = 10, x = 0, y = 0, w = 220, h = 190 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cols = [44, 110, 176];
  const rows = [36, 86];
  const order = [
    [0, 0], [1, 0], [2, 0],
    [0, 1], [1, 1], [2, 1],
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg viewBox="0 0 220 190" width="100%" height="100%">
        <rect x="1" y="1" width="218" height="188" fill="rgba(244,240,232,0.025)" stroke="rgba(244,240,232,0.16)" />
        <CornerTicks w={220} h={190} len={8} inset={9} color="rgba(217,180,74,0.5)" />
        {order.map(([cx, cy], i) => {
          const delay = at + i * 5;
          const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 170 } });
          const op = Math.min(1, p);
          const px = cols[cx];
          const py = rows[cy];
          return (
            <g key={i} opacity={op} transform={`translate(${px} ${py + Math.sin(frame * 0.05 + i) * 1.5}) scale(${0.86 + 0.14 * op})`}>
              <circle cx="0" cy="0" r="18" fill="rgba(244,240,232,0.055)" stroke={i === 1 ? COLOR.gold : "rgba(244,240,232,0.5)"} strokeWidth={i === 1 ? 1.5 : 1.1} />
              <circle cx="0" cy="-4.5" r="6" fill="none" stroke={COLOR.ivory} strokeOpacity="0.82" strokeWidth="1.4" />
              <path d="M-11 12 C-11 3 11 3 11 12" fill="none" stroke={COLOR.ivory} strokeOpacity="0.82" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          );
        })}
        {/* folder berkas terpisah */}
        <g opacity={interpolate(frame, [at + 30, at + 48], [0, 1], clamp)}>
          <line x1="110" y1="108" x2="110" y2="122" stroke="rgba(244,240,232,0.35)" strokeWidth="1.1" strokeDasharray="2 3" />
          <path d="M84 126 H102 L106 120 H136 V158 H84 Z" fill="rgba(244,240,232,0.05)" stroke={COLOR.gold} strokeWidth="1.3" />
          <path d="M93 137 H127 M93 145 H119 M93 153 H111" stroke="rgba(244,240,232,0.55)" strokeWidth="1.1" />
          <text x="110" y="178" textAnchor="middle" fontFamily={FONT.mono} fontSize="8.2" fontWeight="700" letterSpacing="0.1em" fill={COLOR.gold}>
            DIADILI TERPISAH
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 07b — Bingkai memorial                                              */
/* ------------------------------------------------------------------ */

export function MemorialFrame({ at = 10, x = 0, y = 0, w = 700, h = 680 }: {
  at?: number; x?: number; y?: number; w?: number; h?: number;
}) {
  const frame = useCurrentFrame();
  const p = drawProgress(frame, at, 60);
  const len = (w + h) * 1.2;
  const swing = Math.sin(frame * 0.04) * 6 * Math.min(1, p * 1.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, pointerEvents: "none", zIndex: 15 }}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%">
        <rect
          x="10" y="10" width={w - 20} height={h - 20} fill="none"
          stroke="rgba(244,240,232,0.2)" strokeWidth="1" strokeDasharray={len} strokeDashoffset={len * (1 - p)}
        />
        <g fill="none" stroke={COLOR.gold} strokeOpacity="0.7" strokeWidth="2" strokeLinecap="square" opacity={Math.min(1, p * 1.4)}>
          <path d={`M2 ${38} V2 H38`} />
          <path d={`M${w - 38} 2 H${w - 2} V38`} />
          <path d={`M2 ${h - 38} V${h - 2} H38`} />
          <path d={`M${w - 38} ${h - 2} H${w - 2} V${h - 38}`} />
        </g>
        <g opacity={interpolate(frame, [at + 20, at + 55], [0, 1], clamp)} stroke={COLOR.gold} strokeOpacity="0.65" fill="none" strokeWidth="1.1">
          <line x1={w / 2 - 58} y1="2" x2={w / 2 - 12} y2="2" />
          <line x1={w / 2 + 12} y1="2" x2={w / 2 + 58} y2="2" />
          <path d={`M${w / 2} -3 L${w / 2 + 5} 2 L${w / 2} 7 L${w / 2 - 5} 2 Z`} fill={COLOR.gold} stroke="none" transform={`rotate(${swing} ${w / 2} 2)`} />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Glyph untuk node timeline                                      */
/* ------------------------------------------------------------------ */

export type TimelineGlyphKind = "team" | "badge" | "podium" | "exhume" | "witness" | "change" | "megaphone";

export function TimelineGlyph({ kind, color = COLOR.ivory, size = 22 }: {
  kind: TimelineGlyphKind; color?: string; size?: number;
}) {
  return (
    <svg viewBox="0 0 34 34" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {kind === "team" && (
        <>
          <path d="M17 5 L27 9 V17 C27 23 22 27 17 29 C12 27 7 23 7 17 V9 Z" />
          <circle cx="17" cy="14" r="2.6" />
          <path d="M12 22 C12 18 22 18 22 22" />
        </>
      )}
      {kind === "badge" && (
        <>
          <rect x="6" y="9" width="22" height="16" rx="2" />
          <circle cx="13" cy="17" r="2.6" />
          <path d="M18 15 H24 M18 20 H22" />
        </>
      )}
      {kind === "podium" && (
        <>
          <path d="M8 27 H26" />
          <path d="M13 27 V14 H21 V27" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M17 11.4 V14" />
        </>
      )}
      {kind === "exhume" && (
        <>
          <path d="M7 25 H27" />
          <path d="M17 24 V8 M11 14 L17 8 L23 14" />
          <path d="M11 27 H23" strokeOpacity="0.55" />
        </>
      )}
      {kind === "witness" && (
        <>
          <circle cx="17" cy="11" r="3.6" />
          <path d="M8 27 C8 20 26 20 26 27" />
        </>
      )}
      {kind === "change" && (
        <>
          <path d="M9 13 H24 M20 9 L24 13 L20 17" />
          <path d="M25 22 H10 M14 18 L10 22 L14 26" />
        </>
      )}
      {kind === "megaphone" && (
        <>
          <path d="M7 15 L21 9 V25 L7 19 Z" />
          <path d="M11 20 V25" />
          <path d="M25 13 C27 15 27 19 25 21" />
        </>
      )}
    </svg>
  );
}
