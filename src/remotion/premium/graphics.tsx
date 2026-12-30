import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, FONT } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Pustaka motif SVG animasi premium — improvisasi visual per jenis adegan.
 * Semua deterministik per frame (tanpa bahan acak), tanpa gradient.
 * Warna mengikuti konteks: di atas foto/panel gelap memakai gold+ivory;
 * di atas kartu kertas memakai tinta gelap (prop `ink`).
 */

export interface MotifProps {
  at?: number;
  w?: number;
  h?: number;
  /** Warna utama motif (default gold). */
  ink?: string;
  /** Warna sekunder (default ivory). */
  accent?: string;
  /** Warna peringatan kasus (default crimson Sambo). */
  danger?: string;
}

const draw = (frame: number, at: number, span = 55) => interpolate(frame, [at, at + span], [0, 1], clamp);

/** Rute skematis dua titik dengan garis digambar + titik bergerak. */
export function RouteMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, fromLabel = "ASAL", toLabel = "TUJUAN" }: MotifProps & { fromLabel?: string; toLabel?: string }) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 70);
  const dot = interpolate(frame, [at + 20, at + 90], [0, 1], clamp);
  const x = 40 + dot * 210;
  const y = 130 - Math.sin(dot * Math.PI) * 55;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 320 190" width="100%" height="100%">
        <rect x="1" y="1" width="318" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" />
        <circle cx="270" cy="62" r="34" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 6" opacity={p} />
        <path d="M40 130 C110 60, 180 140, 250 78" fill="none" stroke={ink} strokeWidth="2.6" strokeDasharray="300" strokeDashoffset={300 * (1 - p)} />
        <path d="M40 130 C110 60, 180 140, 250 78" fill="none" stroke="rgba(244,240,232,0.18)" strokeWidth="7" strokeDasharray="300" strokeDashoffset={300 * (1 - p)} />
        <circle cx="40" cy="130" r="9" fill="none" stroke={accent} strokeWidth="2.4" opacity={p} />
        <circle cx="40" cy="130" r="3.5" fill={accent} opacity={p} />
        <circle cx="250" cy="78" r="10" fill="none" stroke={danger} strokeWidth="2.6" opacity={p} />
        <circle cx="250" cy="78" r="4" fill={danger} opacity={p} />
        <circle cx={x} cy={y} r="6" fill={ink} opacity={dot > 0 && dot < 1 ? 1 : 0} />
        <text x="40" y="160" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={accent} opacity={p}>{fromLabel.slice(0, 16).toUpperCase()}</text>
        <text x="250" y="108" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={danger} opacity={p}>{toLabel.slice(0, 16).toUpperCase()}</text>
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate}>RUTE SKEMATIS</text>
      </svg>
    </div>
  );
}

/** Peta abstrak dengan pin tempat yang jatuh berurutan. */
export function PinMapMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, pins = ["LOKASI 1", "LOKASI 2", "LOKASI 3"] }: MotifProps & { pins?: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spots = [{ x: 80, y: 118 }, { x: 185, y: 66 }, { x: 262, y: 122 }];
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 320 190" width="100%" height="100%">
        <rect x="1" y="1" width="318" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={`v${i}`} x1={40 + i * 40} y1="18" x2={40 + i * 40} y2="172" stroke="rgba(244,240,232,0.07)" strokeWidth="1" />)}
        {[0, 1, 2, 3].map((i) => <line key={`h${i}`} x1="24" y1={36 + i * 44} x2="296" y2={36 + i * 44} stroke="rgba(244,240,232,0.07)" strokeWidth="1" />)}
        <path d="M24 150 C110 110, 190 170, 296 92" fill="none" stroke="rgba(244,240,232,0.28)" strokeWidth="5" />
        {spots.map((s, i) => {
          const drop = spring({ frame: Math.max(0, frame - at - i * 22), fps, config: { damping: 12, stiffness: 160 } });
          const ty = (1 - Math.min(1, drop)) * -26;
          const label = pins[i] ?? `LOKASI ${i + 1}`;
          return (
            <g key={i} opacity={Math.min(1, drop)} transform={`translate(0 ${ty})`}>
              <path d={`M${s.x} ${s.y} C${s.x - 11} ${s.y - 14}, ${s.x - 9} ${s.y - 30}, ${s.x} ${s.y - 30} C${s.x + 9} ${s.y - 30}, ${s.x + 11} ${s.y - 14}, ${s.x} ${s.y} Z`} fill={ink} />
              <circle cx={s.x} cy={s.y - 19} r="4" fill={COLOR.inkDeep} />
              <text x={s.x} y={s.y + 18} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={COLOR.ivory}>{label.slice(0, 14).toUpperCase()}</text>
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate}>PETA SKEMATIS — BUKAN POSISI FAKTUAL</text>
      </svg>
    </div>
  );
}

/** Bar data horizontal dari angka di narasi. */
export function BarsMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, bars = [] }: MotifProps & { bars?: Array<{ label: string; value: number; display: string }> }) {
  const frame = useCurrentFrame();
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <div style={{ width: w, height: h, padding: "16px 20px" }}>
      {bars.slice(0, 4).map((b, i) => {
        const p = interpolate(frame, [at + i * 18, at + i * 18 + 40], [0, 1], clamp);
        return (
          <div key={i} style={{ marginTop: i === 0 ? 0 : 14, opacity: p }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: "0.1em", color: COLOR.slate, maxWidth: 190, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.label.toUpperCase()}</span>
              <span style={{ fontFamily: FONT.serif, fontSize: 19, color: ink }}>{b.display}</span>
            </div>
            <div style={{ height: 9, background: "rgba(244,240,232,0.12)", marginTop: 5 }}>
              <div style={{ height: "100%", width: `${(b.value / max) * 100 * p}%`, background: ink }} />
            </div>
          </div>
        );
      })}
      {!bars.length && <div style={{ fontFamily: FONT.mono, fontSize: 11, color: COLOR.slate }}>DATA ANGKA — TIDAK DISEBUTKAN NARASI</div>}
    </div>
  );
}

/** Kaca pembesar bergerak di atas baris dokumen (pemeriksaan bukti). */
export function MagnifierMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold }: MotifProps) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 50);
  const sweep = (Math.sin(Math.max(0, frame - at) / 55) + 1) / 2;
  const mx = 70 + sweep * 160;
  const my = 62 + Math.sin(Math.max(0, frame - at) / 41) * 26;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 320 190" width="100%" height="100%">
        <rect x="1" y="1" width="318" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="36" y1={44 + i * 28} x2={36 + (170 - (i % 3) * 42)} y2={44 + i * 28} stroke="rgba(244,240,232,0.4)" strokeWidth="5" opacity={p} />
        ))}
        <g opacity={p}>
          <circle cx={mx} cy={my} r="34" fill="rgba(214,174,85,0.10)" stroke={ink} strokeWidth="3" />
          <line x1={mx + 24} y1={my + 24} x2={mx + 48} y2={my + 48} stroke={ink} strokeWidth="7" strokeLinecap="square" />
        </g>
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate}>PEMERIKSAAN BUKTI — ILUSTRASI</text>
      </svg>
    </div>
  );
}

/** Gelombang audio konferensi pers (bar vertikal deterministik). */
export function WaveformMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, danger = COLOR.crimson }: MotifProps) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 40);
  return (
    <div style={{ width: w, height: h, padding: "18px 22px" }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: "0.18em", color: COLOR.slate, opacity: p }}>SUARA RESMI — ILUSTRASI GELOMBANG</div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, height: h - 58, marginTop: 10 }}>
        {Array.from({ length: 26 }).map((_, i) => {
          const t = Math.max(0, frame - at);
          const env = interpolate(t, [i * 4, i * 4 + 26], [0, 1], clamp);
          const amp = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + t * 0.09) * Math.sin(i * 0.53 + 1));
          return <div key={i} style={{ flex: 1, height: `${Math.round(amp * env * 100)}%`, background: i % 7 === 0 ? danger : ink, opacity: 0.9 }} />;
        })}
      </div>
    </div>
  );
}

/** Tumpukan kartu dokumen yang mengipasi terbuka. */
export function DocStackMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, danger = COLOR.crimson }: MotifProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [-14, 0, 14];
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {cards.map((rot, i) => {
        const p = spring({ frame: Math.max(0, frame - at - i * 14), fps, config: { damping: 18, stiffness: 130 } });
        return (
          <div key={i} style={{
            position: "absolute", left: 70 + i * 55, top: 34, width: 150, height: 132,
            background: i === 1 ? COLOR.paper : "rgba(232,225,210,0.82)",
            transform: `rotate(${rot * Math.min(1, p)}deg) translateY(${(1 - Math.min(1, p)) * 26}px)`,
            opacity: Math.min(1, p), padding: "14px 16px",
            boxShadow: "0 14px 34px rgba(0,0,0,0.5)",
          }}>
            {[0, 1, 2, 3].map((r) => <div key={r} style={{ height: 5, background: "rgba(26,23,18,0.4)", marginTop: r === 0 ? 0 : 11, width: `${86 - r * 13}%` }} />)}
            <div style={{ marginTop: 16, fontFamily: FONT.mono, fontWeight: 700, fontSize: 10, letterSpacing: "0.14em",               color: i === 1 ? danger : "rgba(26,23,18,0.55)" }}>
              {i === 1 ? "BERKAS UTAMA" : "ARSIP"}
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 16, bottom: 10, fontFamily: FONT.mono, fontSize: 9, letterSpacing: "0.18em", color: ink }}>DOKUMEN — VISUALISASI</div>
    </div>
  );
}

/** Denah rumah abstrak generik + pin (bukan denah faktual). */
export function HousePlanMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, danger = COLOR.crimson }: MotifProps) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 65);
  const pinP = interpolate(frame, [at + 45, at + 72], [0, 1], clamp);
  const dash = (len: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - p) });
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 320 190" width="100%" height="100%">
        <rect x="1" y="1" width="318" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" />
        <path d="M92 150 L92 84 L160 48 L228 84 L228 150 Z" fill="rgba(244,240,232,0.05)" stroke={COLOR.ivory} strokeWidth="2" {...dash(420)} />
        <path d="M92 116 H228 M160 116 V150 M160 48 V116" fill="none" stroke="rgba(244,240,232,0.6)" strokeWidth="1.3" {...dash(260)} />
        <line x1="20" y1="166" x2="300" y2="166" stroke="rgba(137,147,163,0.5)" strokeWidth="1.2" strokeDasharray="12 9" opacity={p} />
        <g opacity={pinP}>
          <circle cx="160" cy="104" r={8 + (1 - pinP) * 12} fill="none" stroke={danger} strokeWidth="1.6" />
          <circle cx="160" cy="104" r="5" fill={danger} />
          <text x="160" y="92" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={danger}>LOKASI</text>
        </g>
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate}>DENAH ABSTRAK — BUKAN DENAH FAKTUAL</text>
      </svg>
    </div>
  );
}

/** Lilin peringatan: bingkai sudut + api berkedip deterministik. */
export function MemorialMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold }: MotifProps) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 45);
  const flick = 1 + Math.sin(frame * 0.7) * 0.08 + Math.sin(frame * 1.7) * 0.05;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 320 190" width="100%" height="100%">
        <g fill="none" stroke={ink} strokeWidth="2" opacity={p}>
          <path d="M26 52 V26 H52" /><path d="M268 26 H294 V52" />
          <path d="M26 138 V164 H52" /><path d="M268 164 H294 V138" />
        </g>
        <g opacity={p}>
          <rect x="150" y="104" width="20" height="52" fill={COLOR.ivory} opacity="0.9" />
          <ellipse cx="160" cy="88" rx={11 * flick} ry={20 * flick} fill={ink} />
          <ellipse cx="160" cy="96" rx={5 * flick} ry={10 * flick} fill="#FFF3C4" />
          <rect x="128" y="156" width="64" height="8" fill={COLOR.ivory} opacity="0.5" />
        </g>
        <text x="160" y="182" textAnchor="middle" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.2em" fill={COLOR.slate} opacity={p}>UNTUK MENGINGAT</text>
      </svg>
    </div>
  );
}

/** Cipher: glif terbongkar berurutan, satu sel terlingkari — misteri/surat/kode. */
const CIPHER_GLYPHS = ["∆", "◈", "▣", "⌘", "♆", "*", "†", "‡", "§", "¶", "Ω", "λ", "⊙", "⊕", "⌬", "✦", "☾", "♱", "↯", "⍟", "ᚱ", "ᚹ", "ᚦ", "ᛉ"];
export function CipherMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson }: MotifProps) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 40);
  const hot = 13;
  const hotP = interpolate(frame, [at + 70, at + 95], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        {CIPHER_GLYPHS.map((g, i) => {
          const col = i % 8, row = Math.floor(i / 8);
          const x = 52 + col * 56, y = 58 + row * 44;
          const reveal = interpolate(frame, [at + i * 3, at + i * 3 + 10], [0, 1], clamp);
          const scrambling = frame > at + i * 3 && frame < at + i * 3 + 10;
          const shown = scrambling ? CIPHER_GLYPHS[(i * 7 + Math.floor(frame / 3)) % CIPHER_GLYPHS.length] : g;
          const isHot = i === hot;
          return (
            <g key={i} opacity={Math.max(0.12, reveal)}>
              {isHot && <circle cx={x} cy={y - 8} r={17 * hotP + 4} fill="none" stroke={danger} strokeWidth="2.4" opacity={hotP} />}
              <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontSize="22" fill={isHot ? danger : ink}>{shown}</text>
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>SANDI / SURAT — VISUALISASI</text>
        <text x="466" y="180" textAnchor="end" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={accent} opacity={p * hotP} />
      </svg>
    </div>
  );
}

/** Jaringan: simpul + tepi tergambar, paket cahaya berjalan — kartel/skema/p cult/siber. */
export function NetworkMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, nodes = ["PUSAT", "SIMPUL A", "SIMPUL B", "SIMPUL C"] }: MotifProps & { nodes?: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pts = [{ x: 240, y: 95 }, { x: 96, y: 52 }, { x: 96, y: 138 }, { x: 384, y: 52 }, { x: 384, y: 138 }];
  const edges: Array<[number, number]> = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [3, 4]];
  const p = draw(frame, at, 60);
  const travel = ((Math.max(0, frame - at) % 70) / 70);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        {edges.map(([a, b], i) => {
          const A = pts[a], B = pts[b];
          const len = Math.hypot(B.x - A.x, B.y - A.y);
          const ep = interpolate(frame, [at + i * 8, at + i * 8 + 34], [0, 1], clamp);
          const mx = A.x + (B.x - A.x) * travel, my = A.y + (B.y - A.y) * travel;
          return (
            <g key={i}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={ink} strokeWidth="2" strokeDasharray={len} strokeDashoffset={len * (1 - ep)} opacity={0.85} />
              {i === 0 && ep >= 1 ? <circle cx={mx} cy={my} r="5" fill={danger} /> : null}
            </g>
          );
        })}
        {pts.map((pt, i) => {
          const pop = spring({ frame: Math.max(0, frame - at - i * 14), fps, config: { damping: 14, stiffness: 170 } });
          const isCenter = i === 0;
          const label = nodes[i] ?? `SIMPUL ${i}`;
          return (
            <g key={i} opacity={Math.min(1, pop)}>
              <circle cx={pt.x} cy={pt.y} r={isCenter ? 17 : 11} fill={isCenter ? danger : ink} />
              <circle cx={pt.x} cy={pt.y} r={isCenter ? 7 : 5} fill="#0A0D12" />
              <text x={pt.x} y={pt.y + (isCenter ? 36 : 30)} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={accent}>{label.slice(0, 16).toUpperCase()}</text>
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>JARINGAN SKEMATIS — BUKAN STRUKTUR FAKTUAL</text>
      </svg>
    </div>
  );
}

/** Aliran buku besar: baris nilai + garis aliran panah — fraud/korupsi/terorganisir. */
export function LedgerFlowMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, rows = [] as Array<{ label: string; display: string; value: number }> }: MotifProps & { rows?: Array<{ label: string; display: string; value: number }> }) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 50);
  const list = rows.length ? rows : [{ label: "ALIRAN MASUK", display: "—", value: 3 }, { label: "ALIRAN KELUAR", display: "—", value: 2 }, { label: "SELISIH", display: "—", value: 1 }];
  const max = Math.max(1, ...list.map((r) => r.value));
  if (!rows.length) {
    return (
      <div style={{ width: w, height: h }}>
        <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
          <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
          <text x="240" y="100" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" letterSpacing="0.14em" fill={accent} opacity={p}>DATA ANGKA — TIDAK DISEBUTKAN NARASI</text>
        </svg>
      </div>
    );
  }
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <path d="M70 158 C170 120, 300 128, 410 62" fill="none" stroke={danger} strokeWidth="2.4" strokeDasharray="340" strokeDashoffset={340 * (1 - p)} />
        <path d="M398 50 L414 60 L400 74" fill="none" stroke={danger} strokeWidth="2.4" opacity={p} />
        {list.slice(0, 3).map((r, i) => {
          const rp = interpolate(frame, [at + i * 16, at + i * 16 + 36], [0, 1], clamp);
          const y = 52 + i * 42;
          return (
            <g key={i} opacity={rp}>
              <text x="36" y={y} fontFamily={FONT.mono} fontSize="11" letterSpacing="0.1em" fill={accent}>{r.label.slice(0, 26).toUpperCase()}</text>
              <text x="430" y={y} textAnchor="end" fontFamily={FONT.serif} fontSize="20" fill={ink}>{r.display}</text>
              <rect x="36" y={y + 6} width={380 * rp} height="7" fill={i === 2 ? danger : ink} opacity={0.9} data-max={max} />
              <rect x="36" y={y + 6} width="380" height="7" fill="none" stroke="rgba(244,240,232,0.18)" />
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>ALIRAN BUKU BESAR — ANGKA DARI NARASI</text>
      </svg>
    </div>
  );
}

/** Papan bukti: kartu terpin + benang merah tergambar antar-kartu. */
export function EvidenceBoardMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, cards = ["BUKTI 1", "BUKTI 2", "BUKTI 3"] }: MotifProps & { cards?: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = draw(frame, at, 45);
  const spots = [{ x: 86, y: 62 }, { x: 240, y: 46 }, { x: 164, y: 118 }];
  const centers = spots.map((s) => ({ x: s.x, y: s.y + 16 }));
  const stringP = interpolate(frame, [at + 45, at + 100], [0, 1], clamp);
  const path = `M${centers[0].x} ${centers[0].y} L${centers[1].x} ${centers[1].y} L${centers[2].x} ${centers[2].y} Z`;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(20,16,12,0.82)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <path d={path} fill="none" stroke={danger} strokeWidth="2.2" strokeDasharray="520" strokeDashoffset={520 * (1 - stringP)} />
        {spots.map((s, i) => {
          const pop = spring({ frame: Math.max(0, frame - at - i * 16), fps, config: { damping: 13, stiffness: 180 } });
          const rot = [-4, 3, -2][i];
          const label = cards[i] ?? `BUKTI ${i + 1}`;
          return (
            <g key={i} opacity={Math.min(1, pop)} transform={`rotate(${rot} ${s.x} ${s.y + 20}) translate(0 ${(1 - Math.min(1, pop)) * -18})`}>
              <rect x={s.x - 42} y={s.y} width="84" height="58" fill={COLOR.paper} stroke="rgba(26,23,18,0.4)" />
              <rect x={s.x - 34} y={s.y + 8} width="68" height="30" fill="rgba(26,23,18,0.28)" />
              <text x={s.x} y={s.y + 52} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill="#1A1712">{label.slice(0, 12).toUpperCase()}</text>
              <circle cx={s.x} cy={s.y + 2} r="6" fill={ink} stroke={accent} strokeWidth="1.5" />
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>PAPAN INVESTIGASI — VISUALISASI</text>
      </svg>
    </div>
  );
}

/** Timbangan: balok miring menuju keseimbangan, dua panci turun. */
export function ScalesMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory }: MotifProps & { leftLabel?: string; rightLabel?: string }) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 40);
  const settle = interpolate(frame, [at + 20, at + 110], [0, 1], clamp);
  const tilt = Math.sin(settle * Math.PI * 2) * 6 * (1 - settle) + settle * 2.5;
  const rad = (tilt * Math.PI) / 180;
  const panY = 44 + Math.sin(rad) * 52;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <line x1="240" y1="42" x2="240" y2="158" stroke={ink} strokeWidth="4" opacity={p} />
        <line x1="200" y1="160" x2="280" y2="160" stroke={ink} strokeWidth="4" opacity={p} />
        <g transform={`rotate(${tilt} 240 52)`} opacity={p}>
          <line x1="104" y1="52" x2="376" y2="52" stroke={accent} strokeWidth="3" />
          <circle cx="240" cy="52" r="7" fill={ink} />
        </g>
        {[104, 376].map((x, i) => {
          const dy = i === 0 ? -Math.sin(rad) * 0 + (tilt > 0 ? -4 : 4) * settle : (tilt > 0 ? 4 : -4) * settle;
          const topY = 52 + (i === 0 ? -Math.sin(rad) * 136 : Math.sin(rad) * 136) + dy;
          const botY = topY + 52;
          return (
            <g key={i} opacity={p}>
              <line x1={x} y1={topY} x2={x - 24} y2={botY} stroke={accent} strokeWidth="1.6" />
              <line x1={x} y1={topY} x2={x + 24} y2={botY} stroke={accent} strokeWidth="1.6" />
              <path d={`M${x - 30} ${botY} A30 14 0 0 0 ${x + 30} ${botY} Z`} fill="none" stroke={ink} strokeWidth="2.4" />
              <circle cx={x} cy={botY - 4} r="5" fill={ink} opacity={panY > 0 ? 0.9 : 0} />
            </g>
          );
        })}
        <text x="240" y="182" textAnchor="middle" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.2em" fill={COLOR.slate} opacity={p}>TIMBANGAN — VISUALISASI SIDANG</text>
      </svg>
    </div>
  );
}

/** Kontur peta: cincin tak beraturan tergambar bertahap + pin pusat. */
export function ContourMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, label = "TITIK" }: MotifProps & { label?: string }) {
  const frame = useCurrentFrame();
  const p = draw(frame, at, 45);
  const rings = [
    "M240 36 C300 30, 350 66, 348 102 C346 138, 296 156, 240 154 C184 152, 132 136, 132 98 C132 62, 182 40, 240 36 Z",
    "M240 58 C286 54, 322 78, 320 104 C318 130, 282 144, 240 142 C198 140, 160 128, 160 100 C160 72, 198 60, 240 58 Z",
    "M240 80 C268 78, 292 92, 290 106 C288 122, 264 130, 240 128 C216 126, 190 118, 192 102 C194 86, 216 82, 240 80 Z",
  ];
  const pinP = interpolate(frame, [at + 55, at + 80], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        {rings.map((d, i) => {
          const rp = interpolate(frame, [at + i * 18, at + i * 18 + 55], [0, 1], clamp);
          return <path key={i} d={d} fill="none" stroke={ink} strokeWidth="1.8" opacity={0.35 + i * 0.25} strokeDasharray="620" strokeDashoffset={620 * (1 - rp)} />;
        })}
        <g opacity={pinP}>
          <circle cx="240" cy="104" r={10 + (1 - pinP) * 16} fill="none" stroke={danger} strokeWidth="2" />
          <circle cx="240" cy="104" r="5" fill={danger} />
          <text x="240" y="88" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={accent}>{label.slice(0, 18).toUpperCase()}</text>
        </g>
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>KONTUR SKEMATIS — BUKAN PETA FAKTUAL</text>
      </svg>
    </div>
  );
}

/** Garis waktu simpul: node muncul berurutan dihubungkan progres. */
export function TimelineNodesMotif({ at = 10, w = 320, h = 190, ink = COLOR.gold, accent = COLOR.ivory, danger = COLOR.crimson, items = [] as string[] }: MotifProps & { items?: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = draw(frame, at, 40);
  const list = items.length >= 2 ? items.slice(0, 4) : ["AWAL", "BERKEMBANG", "PUNCAK", "AKHIR"];
  const xs = list.map((_, i) => 70 + i * ((480 - 140) / Math.max(1, list.length - 1)));
  const prog = interpolate(frame, [at + 16, at + 16 + list.length * 26], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 480 190" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="478" height="188" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <line x1={xs[0]} y1="96" x2={xs[xs.length - 1]} y2="96" stroke="rgba(244,240,232,0.2)" strokeWidth="3" />
        <line x1={xs[0]} y1="96" x2={xs[0] + (xs[xs.length - 1] - xs[0]) * prog} y2="96" stroke={ink} strokeWidth="3" />
        {list.map((label, i) => {
          const pop = spring({ frame: Math.max(0, frame - at - 16 - i * 26), fps, config: { damping: 15, stiffness: 180 } });
          const last = i === list.length - 1;
          return (
            <g key={i} opacity={Math.min(1, pop)}>
              <rect x={xs[i] - 9} y="87" width="18" height="18" fill={last ? danger : "#0A0D12"} stroke={last ? danger : ink} strokeWidth="2.4" transform={`rotate(45 ${xs[i]} 96)`} />
              <text x={xs[i]} y={66} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={accent}>{label.slice(0, 16).toUpperCase()}</text>
              <text x={xs[i]} y={132} textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={COLOR.slate}>{String(i + 1).padStart(2, "0")}</text>
            </g>
          );
        })}
        <text x="14" y="24" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.18em" fill={COLOR.slate} opacity={p}>LINIMASA — TANGGAL DI PAPAN BAWAH</text>
      </svg>
    </div>
  );
}

/** Cincin hitung mundur hari (proporsi waktu bab dalam keseluruhan kasus). */
export function CountdownRingMotif({ at = 10, w = 190, h = 190, ink = COLOR.gold, fraction = 0.5, label = "" }: MotifProps & { fraction?: number; label?: string }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 60], [0, 1], clamp);
  const r = 68;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox="0 0 190 190" width="100%" height="100%">
        <circle cx="95" cy="95" r={r} fill="none" stroke="rgba(244,240,232,0.14)" strokeWidth="10" />
        <circle cx="95" cy="95" r={r} fill="none" stroke={ink} strokeWidth="10" strokeDasharray={circ} strokeDashoffset={circ * (1 - fraction * p)} transform="rotate(-90 95 95)" strokeLinecap="square" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.serif, fontSize: 44, lineHeight: 1, color: COLOR.ivory }}>{Math.round(fraction * 100)}%</div>
        {label ? <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 9, letterSpacing: "0.16em", color: COLOR.slate, textAlign: "center", maxWidth: 130 }}>{label.toUpperCase()}</div> : null}
      </div>
    </div>
  );
}
