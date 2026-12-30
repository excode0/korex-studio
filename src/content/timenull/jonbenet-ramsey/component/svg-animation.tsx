import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const XS = [96, 252, 410, 566];

type ChapterLike = CustomDiagramProps["chapter"];

function Frame({ title, chapter, dir, w, h, at, children }: {
  title: string;
  chapter: ChapterLike;
  dir: ArtDirection;
  w: number;
  h: number;
  at: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], clamp);
  const tag = chapter.highlight.length ? chapter.highlight.join(" · ") : chapter.chapter;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} fillOpacity={0.9 * p} stroke={dir.ivory} strokeOpacity={0.22 * p} />
        <rect x="10" y="10" width="620" height="340" fill="none" stroke={dir.muted} strokeOpacity={0.28 * p} />
        <text x="22" y="25" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{cut(title, 38)}</text>
        <text x="618" y="25" textAnchor="end" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.06em" fill={dir.muted} opacity={p}>{cut(chapter.dateLabel.toUpperCase(), 26)}</text>
        <text x="22" y="45" fontFamily={FONT.serif} fontSize="15.5" fill={dir.ivory} opacity={p}>{cut(chapter.headline, 44)}</text>
        <text x="618" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.danger} opacity={p}>{cut(tag.toUpperCase(), 24)}</text>
        <text x="618" y="347" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted} opacity={0.75 * p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

function helix(phase: number, amp: number, cx: number, y0: number, y1: number) {
  const n = 28;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = y0 + (y1 - y0) * t;
    const x = cx + Math.sin(t * Math.PI * 3 + phase) * amp;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));
  const stages = (c.premiumChapters ?? c.milestones).slice(0, 4);
  const rawIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : chapter.kind === "verdict" || chapter.kind === "aftermath" ? stages.length - 1 : 0;
  const curIdx = Math.min(stages.length - 1, Math.max(0, rawIdx));
  const houseP = interpolate(frame, [at + 6, at + 38], [0, 1], clamp);
  const pulse = 0.5 + 0.5 * Math.sin((frame - at) * 0.11);
  const sheetP = interpolate(frame, [at + 10, at + 36], [0, 1], clamp);
  const noteStart = at + Math.min(40, Math.max(18, dur * 0.05));
  const phase = (frame - at) * 0.05;
  const trace = interpolate(frame, [at + 24, at + 24 + Math.max(20, curIdx * 20)], [40, XS[Math.min(XS.length - 1, curIdx)]], clamp);
  const basementFocus = chapter.id === "bab-2";
  return (
    <Frame title="RUMAH RAMSEY · BOULDER" chapter={chapter} dir={dir} w={w} h={h} at={at}>
      {Array.from({ length: 12 }, (_, i) => {
        const fx = 28 + ((i * 53) % 278);
        const raw = i * 47 + (frame - at) * 0.45;
        const fy = 58 + (((raw % 226) + 226) % 226);
        return <circle key={i} cx={fx} cy={fy} r={i % 3 === 0 ? 1.8 : 1.1} fill={dir.ivory} opacity={0.32} />;
      })}

      <line x1="16" y1="293" x2="308" y2="293" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1.5" />
      <g opacity={houseP} transform={`translate(0 ${10 * (1 - houseP)})`}>
        <polygon points="26,130 162,58 298,130" fill={dir.panel} stroke={dir.accent2} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="232" y="64" width="18" height="36" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.8" />
        <rect x="52" y="128" width="220" height="162" fill={dir.inkDeep} stroke={dir.accent2} strokeWidth="2.4" />
        <line x1="52" y1="194" x2="272" y2="194" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1.2" />
        <line x1="52" y1="242" x2="272" y2="242" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1.2" />

        <circle cx="162" cy="98" r="11" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1.4" />
        <line x1="162" y1="87" x2="162" y2="109" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1" />
        <line x1="151" y1="98" x2="173" y2="98" stroke={dir.muted} strokeOpacity={0.5} strokeWidth="1" />
        <text x="162" y="125" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent}>NATAL 1996</text>

        {[78, 210].map((x) => (
          <g key={x}>
            <rect x={x} y="146" width="36" height="30" fill={dir.accent} fillOpacity={0.12} stroke={dir.accent2} strokeWidth="1.6" />
            <line x1={x + 18} y1="146" x2={x + 18} y2="176" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth="1.2" />
            <line x1={x} y1="161" x2={x + 36} y2="161" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth="1.2" />
          </g>
        ))}

        {[76, 214].map((x) => (
          <g key={x}>
            <rect x={x} y="204" width="34" height="28" fill={dir.accent} fillOpacity={0.12} stroke={dir.accent2} strokeWidth="1.6" />
            <line x1={x + 17} y1="204" x2={x + 17} y2="232" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth="1.2" />
            <line x1={x} y1="218" x2={x + 34} y2="218" stroke={dir.accent2} strokeOpacity={0.55} strokeWidth="1.2" />
          </g>
        ))}
        <rect x="142" y="200" width="30" height="40" fill={dir.panel} stroke={dir.accent} strokeWidth="1.8" />
        <circle cx="165" cy="220" r="1.8" fill={dir.accent} />

        <rect x="64" y="248" width="196" height="34" fill={dir.danger} fillOpacity={0.08 + 0.06 * pulse + (basementFocus ? 0.06 : 0)} stroke={dir.danger} strokeOpacity={0.55 + 0.4 * pulse} strokeWidth="1.8" />
        <circle cx="90" cy="265" r="3.5" fill={dir.danger} opacity={0.7 + 0.3 * pulse} />
        <text x="164" y="270" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>RUANG BAWAH TANAH</text>
        <path d="M252 248 H244 V256 H236 V264 H228" fill="none" stroke={dir.muted} strokeOpacity={0.75} strokeWidth="1.6" />
      </g>

      <text x="326" y="68" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2} opacity={sheetP}>CATATAN TEBUSAN · 2,5 HALAMAN</text>
      <g opacity={sheetP} transform={`translate(0 ${8 * (1 - sheetP)}) rotate(-3 397 149)`}>
        <rect x="342" y="68" width="126" height="150" fill={dir.paper} fillOpacity={0.35} />
        <rect x="334" y="74" width="126" height="150" fill={dir.paper} fillOpacity={0.96} />
        <polygon points="460,74 460,92 442,74" fill={dir.paperInk} fillOpacity={0.16} />
        <text x="397" y="105" textAnchor="middle" fontFamily={FONT.serif} fontSize="17" fill={dir.paperInk}>US$118.000</text>
        <line x1="352" y1="112" x2="442" y2="112" stroke={dir.paperInk} strokeOpacity={0.35} strokeWidth="1.2" />
        {[92, 80, 96, 74, 90, 84, 56].map((lw, i) => {
          const y = 124 + i * 13;
          const p = interpolate(frame, [noteStart + i * 7, noteStart + 20 + i * 7], [0, 1], clamp);
          return <line key={i} x1="350" y1={y} x2={350 + lw * p} y2={y} stroke={dir.paperInk} strokeOpacity={0.55} strokeWidth="2.1" strokeLinecap="round" />;
        })}
      </g>

      <text x="624" y="68" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2} opacity={pop(at + 38)}>TELEPON 10.00</text>
      <g opacity={pop(at + 38)}>
        <path d="M530 96 Q558 82 586 96" fill="none" stroke={dir.accent2} strokeWidth="8" strokeLinecap="round" />
        <rect x="524" y="104" width="68" height="28" rx="6" fill={dir.panel} stroke={dir.accent2} strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={544 + i * 14} cy="118" r="2.2" fill={dir.muted} />
        ))}
        <line x1="524" y1="158" x2="592" y2="158" stroke={dir.danger} strokeOpacity={0.7} strokeWidth="1.6" />
        <text x="558" y="150" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>TIDAK BERDERING</text>
      </g>

      <g opacity={pop(at + 60)}>
        <text x="558" y="182" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.accent2}>DNA ORANG ASING</text>
        <path d={helix(phase, 24, 558, 192, 250)} fill="none" stroke={dir.accent2} strokeWidth="2" opacity={0.9} />
        <path d={helix(phase + Math.PI, 24, 558, 192, 250)} fill="none" stroke={dir.accent} strokeWidth="2" opacity={0.9} />
        {[0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 0.92].map((t, i) => {
          const y = 192 + (250 - 192) * t;
          const x1 = 558 + Math.sin(t * Math.PI * 3 + phase) * 24;
          const x2 = 558 + Math.sin(t * Math.PI * 3 + phase + Math.PI) * 24;
          return <line key={i} x1={x1} y1={y} x2={x2} y2={y} stroke={dir.muted} strokeOpacity={0.6} strokeWidth="1.4" />;
        })}
        <text x="558" y="268" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent}>TAK COCOK · 2008</text>
      </g>

      <line x1="40" y1="318" x2="604" y2="318" stroke={dir.muted} strokeOpacity={0.4} strokeWidth="1.4" />
      <line x1="40" y1="318" x2={Math.max(40, trace)} y2="318" stroke={dir.danger} strokeWidth="2" opacity={0.8} />
      {stages.map((m, i) => {
        const p = pop(at + 20 + i * 20);
        const x = XS[Math.min(XS.length - 1, i)];
        const active = i === curIdx;
        const name = m.chapter.replace(/^BAB\s*·\s*/, "");
        return (
          <g key={m.chapter} opacity={p}>
            <circle cx={x} cy="318" r={active ? 6 : 4} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.muted} strokeWidth={active ? 1.5 : 1.2} />
            <text x={x} y="306" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={active ? dir.danger : dir.accent2}>{cut(m.dateLabel.toUpperCase(), 24)}</text>
            <text x={x} y="334" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.ivory} opacity={active ? 1 : 0.72}>{cut(name.toUpperCase(), 25)}</text>
          </g>
        );
      })}
    </Frame>
  );
}
