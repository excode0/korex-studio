import React from "react";
import type { ArtKind } from "../../content/types";
import { TOKENS } from "./tokens";
import { Figure, seg, lerp } from "./components";

/* Figure, seg, lerp kini komponen umum di ./components — diekspor ulang untuk kompatibilitas. */
export { Figure, seg, lerp };

/**
 * Art KOREX HIDUP — noir elegan & misterius, beranimasi per adegan.
 * ATURAN KERAS: hanya warna SOLID, tanpa definisi gradasi apa pun di berkas ini
 * (diverifikasi scripts/validate-content.mjs).
 * `p` = progres bab 0..1 (sinkron narasi), `f` = frame absolut bab (loop halus).
 * Aksi tiap adegan dipicu progres: pintu terbuka, palu menghantam, benang bukti
 * tergambar, rute peta ditempuh, mobil melintas, flash kamera, lilin berkedip.
 */
export const INK = TOKENS.color.ink;
export const PANEL = TOKENS.color.panel;
export const PANEL2 = TOKENS.color.panel2;
export const LINE = TOKENS.color.line;
export const PAPER = TOKENS.color.paper;
export const FOG = TOKENS.color.fog;
export const BRASS = TOKENS.color.brass;
export const EVIDENCE = TOKENS.color.evidence;
export const ICE = TOKENS.color.ice;
export const TEAL = TOKENS.color.teal;
export const IVORY = TOKENS.color.ivory;
export const GLASS = TOKENS.color.glass;
export const FLASH = TOKENS.color.flash;
export const FLAME = TOKENS.color.flame;
export const INK_DEEP = TOKENS.color.inkDeep;
export const INK_STAGE = TOKENS.color.inkStage;
export const INK_BLACK = TOKENS.color.black;
export const SLATE = TOKENS.color.slate;
export const SURFACE = TOKENS.color.surface;
export const CRIMSON_DEEP = TOKENS.color.crimsonDeep;
export const CRIMSON_INK = TOKENS.color.crimsonInk;
const SURFACE_DEEP = TOKENS.color.slateDeep;
const SURFACE_MID = TOKENS.color.slateMid;
const LINE_SOFT = TOKENS.color.lineDark;

const W = 1080;
const H = 1920;

function Stars({ seed = 7, f = 0 }: { seed?: number; f?: number }) {
  const pts: Array<[number, number, number]> = [];
  let v = seed * 9301 + 49297;
  const rnd = () => { v = (v * 233280 + 9301) % 10000000; return v / 10000000; };
  for (let i = 0; i < 46; i++) pts.push([rnd() * W, rnd() * 620, rnd() > 0.8 ? 5 : 3]);
  return (
    <g fill={PAPER}>
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={0.45 + (i % 3) * 0.16 + 0.12 * Math.sin(f * 0.06 + i * 1.7)} />
      ))}
    </g>
  );
}

function Moon() {
  return (
    <g>
      <circle cx="842" cy="300" r="96" fill={PAPER} />
      <circle cx="880" cy="272" r="80" fill="{INK_STAGE}" />
      <circle cx="812" cy="330" r="10" fill="#CFC6AE" />
      <circle cx="872" cy="348" r="7" fill="#CFC6AE" />
    </g>
  );
}

type Anim = { p: number; f: number };

function HouseNight({ p, f }: Anim) {
  const doorOpen = seg(p, 0.24, 0.44);
  const walkIn = seg(p, 0.04, 0.46); // figur es berjalan menuju pintu
  const commanderIn = seg(p, 0.44, 0.68); // figur emas masuk dari kanan, lalu menunjuk
  const tapeIn = seg(p, 0.66, 0.92);
  const flicker = 0.88 + 0.12 * Math.sin(f * 0.35) * Math.sin(f * 0.11 + 2);
  const walkBob = Math.abs(Math.sin(f * 0.28)) * 10 * (walkIn > 0 && walkIn < 1 ? 1 : 0);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      <Stars f={f} /> <Moon />
      <rect x="0" y="1500" width={W} height="420" fill={INK} />
      <rect x="0" y="1492" width={W} height="10" fill={LINE} />
      <rect x="150" y="760" width="780" height="740" fill={PANEL2} stroke={INK} strokeWidth="6" />
      <path d="M90 770 L540 470 L990 770 L930 770 L540 540 L150 770 Z" fill={INK} />
      <rect x="128" y="748" width="824" height="22" fill={BRASS} />
      <rect x="230" y="900" width="150" height="220" fill={INK} stroke={LINE} strokeWidth="6" />
      {/* jendela tengah berkedip halus */}
      <g opacity={flicker}>
        <rect x="460" y="900" width="150" height="220" fill="{BRASS}" stroke={INK} strokeWidth="6" />
        <rect x="527" y="900" width="8" height="220" fill={INK} />
      </g>
      <rect x="690" y="900" width="150" height="220" fill={INK} stroke={LINE} strokeWidth="6" />
      {/* cahaya dari pintu yang terbuka */}
      <rect x="475" y="1180" width="130" height="320" fill="{BRASS}" opacity={doorOpen * 0.95} />
      <path d="M475 1500 L605 1500 L720 1560 L430 1560 Z" fill="{BRASS}" opacity={doorOpen * 0.35} />
      {/* daun pintu bergeser membuka */}
      <g transform={`translate(${-86 * doorOpen} 0)`}>
        <rect x="475" y="1180" width="130" height="320" fill={INK} stroke={BRASS} strokeWidth="5" />
        <circle cx="575" cy="1350" r="8" fill={BRASS} />
      </g>
      <rect x="430" y="1500" width="220" height="26" fill={PANEL2} />
      <rect x="390" y="1526" width="300" height="26" fill={PANEL2} />
      {/* lampu taman berkedip tak teratur */}
      <rect x="120" y="1240" width="10" height="260" fill={INK} />
      <circle cx="125" cy="1222" r="34" fill="{BRASS}" opacity={Math.sin(f * 0.21) > -0.92 ? 1 : 0.35} />
      <rect x="950" y="1240" width="10" height="260" fill={INK} />
      <circle cx="955" cy="1222" r="34" fill="{BRASS}" opacity={Math.sin(f * 0.17 + 3) > -0.92 ? 1 : 0.35} />
      {/* adegan: korban berjalan ke pintu, komandan masuk & menunjuk, lalu pita polisi */}
      <Figure x={lerp(200, 430, walkIn)} y={1560} s={1.15} color={ICE} pose="idle" bob={walkBob} opacity={1 - seg(p, 0.52, 0.62)} />
      <Figure
        x={lerp(920, 720, commanderIn)} y={1580} s={1.25} color={BRASS}
        pose={p > 0.68 ? "point" : "idle"} flip opacity={commanderIn}
        bob={commanderIn > 0 && commanderIn < 1 ? Math.abs(Math.sin(f * 0.28)) * 9 : 0}
      />
      <g transform={`translate(60 1568) scale(${tapeIn} 1) rotate(-3 60 1568)`} opacity={tapeIn}>
        <rect x="0" y="-26" width="960" height="52" fill={BRASS} stroke={INK} strokeWidth="5" />
        {[80, 260, 440, 620, 800].map((x) => (
          <text key={x} x={x} y="10" fill={INK} fontSize="34" fontWeight="900" letterSpacing="4">GARIS POLISI</text>
        ))}
      </g>
      <path d="M40 1500 L40 1180 L110 1180 L110 1500 Z" fill={INK} />
      <circle cx="75" cy="1120" r="110" fill={INK} />
      <circle cx="1010" cy="1180" r="90" fill={INK} />
    </g>
  );
}

function Court({ p, f }: Anim) {
  // palu: dua hantaman — angkat lalu jatuhkan di ±0.5 dan ±0.78
  const swing = (c: number) => {
    const t = (p - c) / 0.14;
    return t < 0 ? 0 : t < 0.45 ? -30 * (t / 0.45) : -30 * (1 - (t - 0.45) / 0.55);
  };
  const gavelRot = -24 + swing(0.42) + swing(0.72);
  const paperIn = seg(p, 0.12, 0.4);
  const standUp = seg(p, 0.55, 0.75);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      <rect x="0" y="0" width={W} height="340" fill={INK} />
      {[120, 360, 600, 840].map((x) => (
        <g key={x}>
          <rect x={x} y="340" width="110" height="980" fill={PANEL2} stroke={INK} strokeWidth="6" />
          <rect x={x - 18} y="320" width="146" height="36" fill={BRASS} />
          <rect x={x - 18} y="1300" width="146" height="36" fill={BRASS} />
        </g>
      ))}
      <rect x="180" y="1420" width="720" height="180" fill={INK} stroke={LINE} strokeWidth="6" />
      <rect x="180" y="1400" width="720" height="26" fill={BRASS} />
      <text x="540" y="1540" textAnchor="middle" fill={PAPER} fontSize="44" fontWeight="700" letterSpacing="10">KEADILAN</text>
      {/* berkas putusan meluncur masuk */}
      <g transform={`translate(${-420 * (1 - paperIn)} 0)`} opacity={paperIn}>
        <rect x="330" y="1330" width="190" height="70" fill={PAPER} stroke={INK} strokeWidth="5" />
        <rect x="350" y="1350" width="120" height="12" fill={INK} opacity="0.7" />
        <rect x="350" y="1372" width="90" height="12" fill={EVIDENCE} />
      </g>
      <g transform={`rotate(${gavelRot} 700 1390)`}>
        <rect x="690" y="1180" width="34" height="210" fill={PAPER} />
        <rect x="605" y="1136" width="200" height="62" fill={PAPER} stroke={INK} strokeWidth="6" />
      </g>
      <ellipse cx="720" cy="1426" rx="150" ry="18" fill={EVIDENCE} opacity={0.4 + 0.6 * Math.max(seg(p, 0.5, 0.56), seg(p, 0.8, 0.86))} />
      <Figure x={300} y={1660 - 26 * standUp} s={1.1} color={FOG} pose="sit" />
      <Figure x={780} y={1660 - 18 * standUp + Math.sin(f * 0.05) * 2} s={1.1} color={BRASS} pose={standUp > 0.5 ? "up" : "idle"} />
    </g>
  );
}

function Prison({ p, f }: Anim) {
  const gateOpen = seg(p, 0.3, 0.52);
  const walk = seg(p, 0.05, 0.95);
  const sweep = Math.sin(f * 0.018) * 14;
  const bob = walk > 0.02 && walk < 0.98 ? Math.abs(Math.sin(f * 0.3)) * 10 : 0;
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="#0C1118" />
      <rect x="0" y="420" width={W} height="1080" fill={PANEL} />
      <Figure x={lerp(190, 890, walk)} y={1560} s={1.35} color={FOG} pose="idle" bob={bob} />
      {/* sorot senter menyapu */}
      <path d="M540 380 L240 1540 L840 1540 Z" fill="{BRASS}" opacity="0.08" transform={`rotate(${sweep} 540 380)`} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect
          key={i} x={90 + i * 112} y={380 - (i === 4 ? 340 * gateOpen : 0)} width="26" height="1160"
          fill={INK} stroke={LINE} strokeWidth="4"
        />
      ))}
      <rect x="0" y="380" width={W} height="34" fill={INK} />
      <rect x="0" y="1506" width={W} height="34" fill={INK} />
      <rect x="0" y="1660" width={W} height="260" fill={INK} />
      <text x="540" y="320" textAnchor="middle" fill={PAPER} fontSize="40" fontWeight="800" letterSpacing="14">DALAM TAHANAN</text>
    </g>
  );
}

function EvidenceBoard({ p }: Anim) {
  const pins: Array<[number, number, string]> = [
    [260, 640, BRASS], [540, 760, EVIDENCE], [820, 620, ICE], [380, 1020, PAPER], [730, 1080, BRASS],
  ];
  const photos: Array<[number, number, string]> = [
    [180, 540, BRASS], [680, 540, ICE], [430, 940, PAPER],
  ];
  const stamp = seg(p, 0.82, 0.98);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{PANEL}" />
      <rect x="90" y="420" width="900" height="1060" fill="{PANEL}" stroke={LINE} strokeWidth="8" />
      {photos.map(([x, y, c], i) => {
        const s = seg(p, 0.05 + i * 0.14, 0.2 + i * 0.14);
        const cx = x + 110; const cy = y + 130;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${[-4, 3, -2][i]} ${cx} ${cy}) scale(${Math.max(0.01, s)}) translate(${-cx} ${-cy})`}>
            <rect x={x} y={y} width="220" height="260" fill={PANEL2} stroke={PAPER} strokeWidth="8" />
            <circle cx={cx} cy={cy} r="46" fill={c} />
          </g>
        );
      })}
      {pins.map(([x, y], i) => {
        if (i === 0) return null;
        const draw = seg(p, 0.4 + (i - 1) * 0.12, 0.58 + (i - 1) * 0.12);
        const len = Math.hypot(x - pins[i - 1][0], y - pins[i - 1][1]);
        return (
          <line key={i} x1={pins[i - 1][0]} y1={pins[i - 1][1]} x2={x} y2={y}
            stroke={EVIDENCE} strokeWidth="7" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        );
      })}
      {pins.map(([x, y, c], i) => {
        const s = seg(p, 0.34 + i * 0.13, 0.46 + i * 0.13);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0.01, s)})`}>
            <circle r="22" fill={c} stroke={INK} strokeWidth="6" />
            <circle r="7" fill={INK} />
          </g>
        );
      })}
      <rect x="150" y="1560" width="780" height="120" fill={INK} stroke={LINE} strokeWidth="5" />
      <text x="540" y="1640" textAnchor="middle" fill={PAPER} fontSize="42" fontWeight="800" letterSpacing="6">BARANG BUKTI</text>
      <g transform={`rotate(-8 820 1390) scale(${0.6 + 0.4 * stamp}) translate(${820 - 820 * (0.6 + 0.4 * stamp)} ${1390 - 1390 * (0.6 + 0.4 * stamp)})`} opacity={stamp}>
        <rect x="690" y="1340" width="260" height="100" fill="none" stroke={EVIDENCE} strokeWidth="10" />
        <text x="820" y="1406" textAnchor="middle" fill={EVIDENCE} fontSize="52" fontWeight="900">ARSIP</text>
      </g>
    </g>
  );
}

function MapScene({ p, f }: Anim) {
  const route = seg(p, 0.08, 0.62);
  const pins: Array<[number, number, string]> = [[240, 1080, BRASS], [470, 900, PAPER], [760, 940, EVIDENCE]];
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      {[520, 720, 920, 1120, 1320].map((y) => <line key={y} x1="0" y1={y} x2={W} y2={y} stroke={PANEL2} strokeWidth="4" />)}
      {[200, 400, 600, 800, 980].map((x) => <line key={x} x1={x} y1="300" x2={x} y2={H} stroke={PANEL2} strokeWidth="4" />)}
      <path d="M80 900 L300 620 L560 700 L760 520 L1000 760 L940 1180 L620 1360 L260 1300 L90 1120 Z" fill="{SURFACE_DEEP}" stroke={LINE} strokeWidth="6" />
      <path d="M180 980 L420 840 L700 950 L860 1120 L560 1240 L240 1180 Z" fill="#263144" />
      {/* rute tergambar bertahap */}
      <path d="M240 1080 L470 900 L760 940" fill="none" stroke={BRASS} strokeWidth="12" pathLength={100}
        strokeDasharray={`${100 * route} 100`} />
      <path d="M240 1080 L470 900 L760 940" fill="none" stroke={INK} strokeWidth="4" pathLength={100}
        strokeDasharray={`${100 * route} 100`} strokeDashoffset={-6} opacity="0.45" />
      {pins.map(([x, y, c], i) => {
        const s = seg(p, 0.5 + i * 0.15, 0.62 + i * 0.15);
        const pulse = ((f / 1.6 + i * 20) % 60) / 60;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={26 + pulse * 74} fill="none" stroke={c} strokeWidth="5" opacity={s * (1 - pulse) * 0.85} />
            <g transform={`translate(${x} ${y}) scale(${Math.max(0.01, s)})`}>
              <path d="M0 0 L0 -90" stroke={c} strokeWidth="10" />
              <circle cx="0" cy="-118" r="38" fill={c} stroke={INK} strokeWidth="8" />
              <circle cx="0" cy="-118" r="13" fill={INK} />
            </g>
          </g>
        );
      })}
      <rect x="120" y="1500" width="840" height="150" fill={INK} stroke={LINE} strokeWidth="5" />
      <text x="540" y="1598" textAnchor="middle" fill={PAPER} fontSize="46" fontWeight="700" letterSpacing="8">PETA PERISTIWA</text>
    </g>
  );
}

function Car({ x, wheel }: { x: number; wheel: number }) {
  return (
    <g transform={`translate(${x} 1452)`}>
      <path d="M-160 60 L-120 -6 L-30 -12 L40 -64 L150 -64 L210 -10 L240 60 Z" fill={PANEL2} stroke={PAPER} strokeWidth="5" />
      <rect x="-40" y="-58" width="70" height="44" fill="{GLASS}" />
      <rect x="48" y="-58" width="86" height="44" fill="{GLASS}" />
      <circle cx="-95" cy="62" r="34" fill={INK} stroke={PAPER} strokeWidth="5" />
      <circle cx="140" cy="62" r="34" fill={INK} stroke={PAPER} strokeWidth="5" />
      <g transform={`rotate(${wheel} -95 62)`}><line x1="-95" y1="36" x2="-95" y2="88" stroke={PAPER} strokeWidth="6" /></g>
      <g transform={`rotate(${wheel} 140 62)`}><line x1="140" y1="36" x2="140" y2="88" stroke={PAPER} strokeWidth="6" /></g>
      <path d="M240 20 L340 52 L240 74 Z" fill="{FLASH}" opacity="0.75" />
    </g>
  );
}

function StreetScene({ p, f }: Anim) {
  const buildings = [60, 220, 380, 540, 700, 860];
  const carX = lerp(-380, 1420, seg(p, 0.12, 0.88));
  const walk = seg(p, 0.2, 0.85);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      <Moon />
      {buildings.map((x, i) => (
        <g key={x}>
          <rect x={x} y={560 + (i % 3) * 90} width="130" height={H} fill={i % 2 ? PANEL : PANEL2} stroke={INK} strokeWidth="5" />
          {[0, 1, 2, 3].map((r) => [0, 1].map((c) => {
            const onAt = ((i * 7 + r * 3 + c * 5) % 10) / 10;
            const lit = p > onAt * 0.75;
            return (
              <rect key={`${r}-${c}`} x={x + 18 + c * 58} y={620 + (i % 3) * 90 + r * 130} width="36" height="56"
                fill={lit ? "{BRASS}" : INK} opacity={lit ? 0.75 + 0.25 * Math.sin(f * 0.1 + i + r) : 1} />
            );
          }))}
        </g>
      ))}
      <rect x="0" y="1560" width={W} height="360" fill={INK} />
      <rect x="0" y="1552" width={W} height="12" fill={LINE} />
      {[180, 540, 900].map((x, i) => (
        <g key={x}>
          <rect x={x} y="1180" width="12" height="380" fill={INK} />
          <circle cx={x + 6} cy="1158" r="40" fill="{BRASS}" opacity={Math.sin(f * 0.23 + i * 2.1) > -0.9 ? 1 : 0.3} />
          <ellipse cx={x + 6} cy="1580" rx="130" ry="20" fill="{BRASS}" opacity="0.28" />
        </g>
      ))}
      <Car x={carX} wheel={f * 7} />
      <Figure x={lerp(250, 470, walk)} y={1640} s={1.1} color={ICE} pose="idle" bob={walk > 0 && walk < 1 ? Math.abs(Math.sin(f * 0.3)) * 9 : 0} />
      <Figure x={760} y={1660} s={1.05} color={FOG} pose={p > 0.55 ? "point" : "idle"} flip opacity={seg(p, 0.3, 0.5)} />
    </g>
  );
}

function PressScene({ p, f }: Anim) {
  const flashSpike = Math.pow(Math.max(0, Math.sin(f * 0.16)), 6);
  const flash2 = Math.pow(Math.max(0, Math.sin(f * 0.13 + 2.4)), 8);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      <rect x="110" y="430" width="860" height="560" fill={PAPER} stroke={INK} strokeWidth="10" />
      <rect x="110" y="430" width="860" height="110" fill={EVIDENCE} />
      <text x="540" y="505" textAnchor="middle" fill="#fff" fontSize="54" fontWeight="900" letterSpacing="8">SIARAN RESMI</text>
      {[0, 1, 2].map((i) => {
        const w = seg(p, 0.12 + i * 0.18, 0.4 + i * 0.18) * (740 - i * 130);
        return <rect key={i} x={170} y={600 + i * 110} width={w} height="26" fill={INK} opacity="0.75" />;
      })}
      <g transform="translate(250 1260)">
        <rect x="0" y="60" width="300" height="190" fill={INK} stroke={LINE} strokeWidth="6" />
        <circle cx="150" cy="155" r="58" fill={PANEL2} stroke={PAPER} strokeWidth="8" />
        <circle cx="150" cy="155" r="22" fill={PAPER} opacity={0.4 + flashSpike * 0.6} />
        <g transform={`translate(340 110) scale(${0.4 + flashSpike * 1.5})`} opacity={flashSpike}>
          <path d="M0 -90 L24 -28 L84 -34 L36 6 L66 58 L6 30 L-30 84 L-26 22 L-86 30 L-38 -8 L-70 -58 L-12 -34 Z" fill="{FLASH}" stroke={INK} strokeWidth="5" />
        </g>
        <g transform={`translate(120 -40) scale(${0.3 + flash2 * 1.3})`} opacity={flash2}>
          <path d="M0 -80 L20 -24 L74 -28 L32 4 L58 50 L4 24 L-26 74 L-22 18 L-74 24 L-32 -6 L-60 -50 L-10 -28 Z" fill="{FLASH}" stroke={INK} strokeWidth="5" />
        </g>
      </g>
      <Figure x={lerp(980, 800, seg(p, 0.15, 0.45))} y={1520} s={1.2} color={BRASS} pose={p > 0.45 ? "point" : "idle"} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={120 + i * 240} y={1620} width="170" height="110" fill={PANEL2} stroke={LINE} strokeWidth="5"
          transform={`translate(0 ${-260 * (1 - seg(p, 0.3 + i * 0.14, 0.55 + i * 0.14))})`} />
      ))}
      <rect x="0" y="1660" width={W} height="260" fill={INK} opacity="0.55" />
    </g>
  );
}

function ArchiveScene({ p, f }: Anim) {
  const walk = seg(p, 0.1, 0.7);
  const flap = seg(p, 0.55, 0.85);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="#0F151D" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x="80" y={560 + row * 340} width="920" height="26" fill={LINE} />
          {[150, 420, 690].map((x, i) => {
            const s = seg(p, 0.04 + (row * 3 + i) * 0.05, 0.2 + (row * 3 + i) * 0.05);
            return (
              <g key={x} transform={`translate(${x + 115} ${430 + row * 340 + 65}) scale(${Math.max(0.01, s)}) translate(${-x - 115} ${-430 - row * 340 - 65})`}>
                <rect x={x} y={430 + row * 340} width="230" height="130" fill={[PANEL2, INK, "{SURFACE}"][i] as string} stroke={LINE} strokeWidth="5" />
                <rect x={x + 70} y={430 + row * 340 - 34} width="90" height="36" fill={BRASS} />
                <rect x={x + 24} y={505 + row * 340} width="150" height="14" fill={PAPER} opacity="0.55" />
              </g>
            );
          })}
        </g>
      ))}
      {/* folder terbuka di atas meja */}
      <g transform="translate(540 1480)">
        <rect x="-190" y="0" width="380" height="150" fill={PAPER} stroke={INK} strokeWidth="6" />
        <rect x="-150" y="26" width="300" height="16" fill={INK} opacity="0.65" />
        <rect x="-150" y="58" width="220" height="16" fill={INK} opacity="0.45" />
        <g transform={`rotate(${-52 * flap} -190 0)`}>
          <rect x="-190" y="-130" width="380" height="130" fill="#DCD2BC" stroke={INK} strokeWidth="6" />
        </g>
      </g>
      <Figure x={lerp(240, 420, walk)} y={1720} s={1.15} color={PAPER} pose={p > 0.7 ? "point" : "idle"} bob={walk > 0 && walk < 1 ? Math.abs(Math.sin(f * 0.3)) * 8 : 0} />
      <rect x="0" y="0" width={W} height="300" fill={INK} />
      <text x="540" y="190" textAnchor="middle" fill={PAPER} fontSize="58" fontWeight="800" letterSpacing="16">ARSIP</text>
    </g>
  );
}

function CityScene({ p, f }: Anim) {
  const walk = seg(p, 0.15, 0.9);
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_STAGE}" />
      <Stars seed={3} f={f} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 30 + i * 150; const h = [820, 1040, 700, 1180, 860, 980, 760][i];
        return (
          <g key={i}>
            <rect x={x} y={1500 - h} width="120" height={h + 420} fill={i % 2 ? PANEL2 : PANEL} stroke={INK} strokeWidth="5" />
            {Array.from({ length: 5 }).map((_, r) => {
              const onAt = ((i * 11 + r * 7) % 10) / 10;
              const lit = p > onAt * 0.8;
              return <rect key={r} x={x + 18} y={1500 - h + 40 + r * (h / 5.4)} width="30" height="40" fill={lit ? "{BRASS}" : INK} opacity={lit ? 0.8 + 0.2 * Math.sin(f * 0.08 + i + r) : 1} />;
            })}
          </g>
        );
      })}
      <rect x="0" y="1490" width={W} height="430" fill={INK} />
      <rect x="0" y="1482" width={W} height="10" fill={BRASS} />
      <Figure x={lerp(180, 430, walk)} y={1660} s={1.2} color={ICE} pose="idle" bob={walk > 0 && walk < 1 ? Math.abs(Math.sin(f * 0.3)) * 9 : 0} />
      <Figure x={740} y={1680} s={1.15} color={EVIDENCE} pose={p > 0.5 ? "point" : "idle"} flip opacity={seg(p, 0.25, 0.45)} />
    </g>
  );
}

function TributeScene({ p, f }: Anim) {
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="{INK_DEEP}" />
      <Stars seed={11} f={f} />
      {[190, 360, 540, 720, 890].map((x, i) => {
        const lit = seg(p, i * 0.12, i * 0.12 + 0.18);
        const flameScale = 1 + 0.16 * Math.sin(f * 0.32 + i * 1.9);
        const top = 1180 - (i % 2) * 60;
        return (
          <g key={x} opacity={0.25 + 0.75 * lit}>
            <rect x={x - 16} y={top} width="32" height={360 + (i % 2) * 60} fill={PAPER} />
            <g transform={`translate(${x} ${top - 8}) scale(1 ${Math.max(0.01, lit * flameScale)}) translate(${-x} ${-top + 8})`}>
              <path d={`M${x} ${top - 100} Q${x + 38} ${top - 20} ${x} ${top + 30} Q${x - 38} ${top - 20} ${x} ${top - 100} Z`} fill="{FLAME}" />
              <circle cx={x} cy={top + 8} r="14" fill="{FLASH}" />
            </g>
            <ellipse cx={x} cy={1560} rx="90" ry="16" fill="#000" opacity="0.6" />
          </g>
        );
      })}
      {[300, 460, 620, 780].map((x, i) => {
        const s = seg(p, 0.3 + i * 0.13, 0.5 + i * 0.13);
        return (
          <g key={x} transform={`translate(${x} 1480) scale(${Math.max(0.01, s)})`}>
            <circle cx="0" cy="-10" r="26" fill={[EVIDENCE, BRASS, PAPER, ICE][i] as string} />
            <circle cx="-34" cy="16" r="20" fill={[BRASS, PAPER, ICE, EVIDENCE][i] as string} />
            <circle cx="34" cy="16" r="20" fill={[PAPER, ICE, EVIDENCE, BRASS][i] as string} />
            <circle cx="0" cy="4" r="10" fill={INK} />
          </g>
        );
      })}
      <rect x="0" y="1620" width={W} height="300" fill={INK} />
      <path d="M0 1620 L1080 1620 L1080 1640 L0 1640 Z" fill={BRASS} />
    </g>
  );
}

const SCENES: Record<ArtKind, (a: Anim) => React.ReactNode> = {
  "house-night": (a) => <HouseNight {...a} />,
  court: (a) => <Court {...a} />,
  prison: (a) => <Prison {...a} />,
  evidence: (a) => <EvidenceBoard {...a} />,
  map: (a) => <MapScene {...a} />,
  street: (a) => <StreetScene {...a} />,
  press: (a) => <PressScene {...a} />,
  archive: (a) => <ArchiveScene {...a} />,
  city: (a) => <CityScene {...a} />,
  "victim-tribute": (a) => <TributeScene {...a} />,
};

/** Latar ilustrasi beranimasi. `crop` = viewBox stage dari composition engine (default kanvas penuh). */
export function NoirArt({ kind, progress = 0, frame = 0, crop, fit = "slice", opacity = 1 }: { kind: ArtKind; progress?: number; frame?: number; crop?: string; fit?: "slice" | "meet"; opacity?: number }) {
  const Scene = SCENES[kind] ?? HouseNight;
  const p = Math.min(1, Math.max(0, progress));
  return (
    <svg viewBox={crop ?? `0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio={fit === "meet" ? "xMidYMid meet" : "xMidYMid slice"} fontFamily="Manrope, Arial Narrow, sans-serif" aria-hidden opacity={opacity}>
      {Scene({ p, f: frame })}
      <filter id="korex-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect x="0" y="0" width={W} height={H} filter="url(#korex-grain)" opacity="0.055" />
    </svg>
  );
}
