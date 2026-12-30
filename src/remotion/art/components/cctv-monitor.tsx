import React from "react";
import { TOKENS } from "../tokens";
import { ART_FONT, MONO_FONT, spike } from "./shared";

/**
 * CCTV-MONITOR — monitor CCTV dengan feed kamera terbaca (rumah menyala,
 * dua figur di halaman) + unit DVR dengan slot harddisk.
 * Jangkar (0,0) = kiri-atas monitor; ukuran desain 860×560, DVR di bawahnya.
 */
export interface CctvMonitorProps {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  recOn?: boolean;
  glitch?: number;
  signalLost?: number;
  timestamp?: string;
  label?: string;
  dvr?: boolean;
  dvrSwap?: number;
}

export function CctvMonitor({
  x, y, scale = 1, opacity = 1, recOn = true, glitch = 0, signalLost = 0,
  timestamp = "—— —— ——", label = "CAM 01", dvr = true, dvrSwap = 0,
}: CctvMonitorProps) {
  const C = TOKENS.color;
  const jit = (i: number) => Math.sin((i + 1) * 7.3) * 22 * glitch;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {/* monitor */}
      <rect x={-16} y={-16} width={892} height={592} rx={18} fill={C.panel2} stroke={C.ink} strokeWidth={6} />
      <rect x={0} y={0} width={860} height={560} rx={10} fill="#0A1410" />
      <rect x={26} y={26} width={808} height={508} rx={6} fill={C.inkStage} />

      {/* feed: halaman rumah dinas malam */}
      <g>
        <rect x={26} y={26} width={808} height={508} fill={C.slateDeep} opacity={0.55} />
        <rect x={26} y={26} width={808} height={150} fill="#0D1828" opacity={0.55} />
        {[90, 180, 300, 560, 700].map((sx, i) => (
          <circle key={sx} cx={sx} cy={70 + (i % 3) * 34} r={3.4} fill={C.ivory} opacity={0.65} />
        ))}
        <circle cx={432} cy={72} r={21} fill={C.ivory} opacity={0.55} />
        <circle cx={442} cy={64} r={17} fill="#16233D" opacity={0.9} />
        {/* pohon & pagar halaman */}
        <rect x={96} y={300} width={14} height={130} fill={C.ink} />
        <circle cx={103} cy={268} r={58} fill={C.ink} />
        <circle cx={150} cy={240} r={42} fill={C.ink} />
        <rect x={26} y={392} width={808} height={10} fill={C.lineDark} opacity={0.8} />
        {[60, 150, 700, 790].map((fx) => (
          <rect key={fx} x={fx} y={368} width={12} height={64} fill={C.ink} opacity={0.85} />
        ))}
        {/* rumah */}
        <rect x={300} y={196} width={340} height={230} fill={C.surface} stroke={C.line} strokeWidth={4} />
        <path d="M272 204 L470 96 L668 204 L630 204 L470 128 L310 204 Z" fill={C.ink} />
        <path d="M286 198 L470 116 L654 198" fill="none" stroke={C.line} strokeWidth={4} opacity={0.7} />
        <rect x={440} y={330} width={80} height={96} fill={C.gold} opacity={0.95} />
        <circle cx={508} cy={380} r={7} fill={C.ink} />
        <rect x={330} y={250} width={72} height={86} fill={C.gold} opacity={0.75} />
        <line x1={366} y1={250} x2={366} y2={336} stroke={C.ink} strokeWidth={4} />
        <line x1={330} y1={293} x2={402} y2={293} stroke={C.ink} strokeWidth={4} />
        <rect x={548} y={250} width={72} height={86} fill={C.gold} opacity={0.45} />
        <line x1={584} y1={250} x2={584} y2={336} stroke={C.ink} strokeWidth={4} opacity={0.6} />
        <rect x={290} y={426} width={360} height={12} fill={C.line} opacity={0.5} />
        {/* mobil terparkir di halaman kanan */}
        <g>
          <path d="M690 452 L700 428 L742 422 L762 404 L806 404 L824 422 L838 432 L840 452 Z" fill={C.slateDeep} stroke={C.line} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={718} cy={454} r={13} fill={C.ink} />
          <circle cx={812} cy={454} r={13} fill={C.ink} />
          <circle cx={834} cy={438} r={5} fill={C.flash} opacity={0.8} />
        </g>
        {/* lampu jalan halaman */}
        <rect x={222} y={330} width={7} height={100} fill={C.ink} />
        <circle cx={232} cy={324} r={15} fill={C.flash} opacity={0.25} />
        <circle cx={232} cy={324} r={6} fill={C.flash} />
        <rect x={26} y={426} width={808} height={108} fill={C.ink} />
        {/* dua figur di halaman */}
        <g>
          <circle cx={352} cy={352} r={19} fill={C.ice} />
          <rect x={332} y={372} width={40} height={78} rx={14} fill={C.ice} />
          <rect x={338} y={446} width={12} height={44} fill={C.inkStage} />
          <rect x={356} y={446} width={12} height={44} fill={C.inkStage} />
        </g>
        <g>
          <circle cx={592} cy={356} r={19} fill={C.gold} />
          <rect x={572} y={376} width={40} height={74} rx={14} fill={C.gold} />
          <rect x={578} y={446} width={12} height={44} fill={C.inkStage} />
          <rect x={596} y={446} width={12} height={44} fill={C.inkStage} />
        </g>
        {/* scanlines + vignette + sudut bidik kamera */}
        {[90, 170, 250, 330, 410, 490].map((sy) => (
          <rect key={sy} x={26} y={sy} width={808} height={3} fill="#FFF" opacity={0.05} />
        ))}
        <rect x={26} y={26} width={808} height={508} fill="none" stroke="#000" strokeWidth={26} opacity={0.35} />
        {[[44, 44, 1, 1], [816, 44, -1, 1], [44, 516, 1, -1], [816, 516, -1, -1]].map(([cx, cy, dx, dy], i) => (
          <path key={i} d={`M${cx} ${cy + dy * 30} L${cx} ${cy} L${cx + dx * 30} ${cy}`} fill="none" stroke={C.teal} strokeWidth={5} opacity={0.75} />
        ))}
        <circle cx={430} cy={280} r={26} fill="none" stroke={C.teal} strokeWidth={3} opacity={0.4} />
        <line x1={404} y1={280} x2={456} y2={280} stroke={C.teal} strokeWidth={3} opacity={0.4} />
      </g>

      {/* overlay teks kamera */}
      <text x={52} y={80} fill={C.teal} fontSize={34} fontWeight="700" fontFamily={MONO_FONT}>{label}</text>
      <circle cx={776} cy={66} r={14} fill={C.crimson} opacity={recOn ? 1 : 0.18} />
      <text x={736} y={106} fill={C.teal} fontSize={28} fontWeight="700" fontFamily={MONO_FONT}>REC</text>
      <rect x={52} y={92} width={180} height={5} fill={C.teal} opacity={0.7} />
      <text x={52} y={506} fill={C.teal} fontSize={30} fontWeight="700" fontFamily={MONO_FONT}>{timestamp}</text>

      {/* garis glitch tipis */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={26 + jit(i)} y={140 + i * 110} width={808} height={5 + (i % 2) * 5} fill={i % 2 ? C.ivory : C.teal} opacity={glitch * 0.55} />
      ))}
      {glitch > 0.4 && (
        <g opacity={(glitch - 0.4) * 0.8}>
          <rect x={120} y={180} width={300} height={120} fill={C.teal} opacity={0.25} />
          <rect x={520} y={300} width={260} height={90} fill={C.crimson} opacity={0.22} />
        </g>
      )}

      {/* sinyal hilang */}
      {signalLost > 0.01 && (
        <g opacity={signalLost}>
          <rect x={26} y={26} width={808} height={508} fill={C.black} opacity={0.96} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={26} y={80 + i * 78} width={808} height={4} fill={C.slate} opacity={0.35} />
          ))}
          <text x={430} y={296} textAnchor="middle" fill={C.ivory} fontSize={70} fontWeight="900" fontFamily={ART_FONT} letterSpacing={2}>SINYAL HILANG</text>
          <rect x={430 - 110} y={326} width={220} height={7} fill={C.crimson} />
          <text x={430} y={382} textAnchor="middle" fill={C.slate} fontSize={28} fontFamily={MONO_FONT}>TIDAK ADA REKAMAN</text>
        </g>
      )}

      {/* unit DVR */}
      {dvr && (
        <g transform="translate(0 612)">
          <rect x={90} y={0} width={680} height={196} rx={14} fill={C.panel2} stroke={C.ink} strokeWidth={6} />
          <text x={430} y={52} textAnchor="middle" fill={C.slate} fontSize={29} fontWeight="700" fontFamily={ART_FONT} letterSpacing={6}>UNIT DVR</text>
          {/* slot harddisk */}
          <rect x={150} y={78} width={560} height={64} rx={8} fill={C.ink} stroke={C.line} strokeWidth={3} />
          <g transform={`translate(${-105 * dvrSwap} 0)`} opacity={1 - dvrSwap * 0.55}>
            <rect x={180} y={88} width={210} height={44} rx={6} fill={C.gold} stroke={C.ink} strokeWidth={4} />
            <text x={285} y={119} textAnchor="middle" fill={C.ink} fontSize={25} fontWeight="900" fontFamily={ART_FONT}>HARDDISK ASLI</text>
          </g>
          <g transform={`translate(${190 * (1 - dvrSwap)} 0)`} opacity={dvrSwap}>
            <rect x={470} y={88} width={215} height={44} rx={6} fill={C.crimson} stroke={C.ink} strokeWidth={4} />
            <text x={577} y={119} textAnchor="middle" fill={C.white} fontSize={23} fontWeight="900" fontFamily={ART_FONT}>PENGGANTI</text>
          </g>
          <circle cx={150} cy={168} r={7} fill={C.teal} opacity={0.5 + 0.5 * dvrSwap} />
          <rect x={176} y={161} width={120} height={12} rx={6} fill={C.line} />
          <text x={710} y={174} textAnchor="end" fill={C.slate} fontSize={24} fontFamily={MONO_FONT}>SLOT 01</text>
        </g>
      )}
    </g>
  );
}

export const recBlink = (f: number, speed = 0.12) => Math.sin(f * speed) > 0;
export const glitchBurst = (f: number, speed = 0.4, phase = 0) => spike(f, speed, phase);

export default CctvMonitor;
