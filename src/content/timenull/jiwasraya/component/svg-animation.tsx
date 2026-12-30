import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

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

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));
  const stages = (c.premiumChapters ?? c.milestones).slice(0, 4);
  const rawIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : chapter.kind === "verdict" ? 2 : chapter.kind === "aftermath" ? 3 : 0;
  const curIdx = Math.min(stages.length - 1, Math.max(0, rawIdx));
  const riseP = interpolate(frame, [at + 6, at + 40], [0, 1], clamp);
  const riseEnd = at + Math.min(110, Math.max(64, dur * 0.2));
  const crashEnd = at + Math.min(180, Math.max(122, dur * 0.34));
  const pRise = interpolate(frame, [at + 24, riseEnd], [0, 1], clamp);
  const pCrash = interpolate(frame, [riseEnd - 8, crashEnd], [0, 1], clamp);
  const lossP = interpolate(frame, [at + 34, at + 118], [0, 1], clamp);
  const shown = (16.8 * lossP).toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const trace = interpolate(frame, [at + 24, at + 24 + Math.max(24, curIdx * 18)], [100, 107 + curIdx * 48], clamp);
  const risePath = "M194 234 L218 224 L242 216 L266 202 L290 188 L314 168 L334 142 L346 118";
  const crashPath = "M346 118 L364 160 L382 206 L402 232";
  const bars = [10, 16, 22, 28, 36, 46, 58];
  return (
    <Frame title="ALIRAN DANA JIWASRAYA" chapter={chapter} dir={dir} w={w} h={h} at={at}>
      <text x="80" y="90" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.ivory}>DANA PENSIUNAN</text>
      <g opacity={riseP} transform={`translate(0 ${10 * (1 - riseP)})`}>
        <polygon points="22,134 80,102 138,134" fill={dir.panel} stroke={dir.accent} strokeWidth="2" strokeLinejoin="round" />
        <rect x="30" y="134" width="100" height="86" fill={dir.inkDeep} stroke={dir.accent2} strokeWidth="1.8" />
        {[38, 63, 88, 113].map((x) => (
          <rect key={x} x={x} y="142" width="10" height="62" fill={dir.accent} fillOpacity={0.24} stroke={dir.accent} strokeWidth="1.2" />
        ))}
        <rect x="24" y="220" width="112" height="8" fill={dir.panel} stroke={dir.accent} strokeWidth="1.6" />
        <text x="80" y="127" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent}>JIWASRAYA</text>
        <text x="80" y="242" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.muted}>KANTOR BUMN</text>
      </g>

      {[0, 1, 2].map((i) => {
        const cx = 46 + i * 34;
        const p = pop(at + 38 + i * 8);
        return (
          <g key={i} opacity={p}>
            <circle cx={cx} cy="270" r="5" fill="none" stroke={dir.accent2} strokeWidth="2" />
            <path d={`M${cx - 9} 288 q9 -16 18 0`} fill="none" stroke={dir.accent2} strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      })}
      <text x="80" y="306" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.muted} opacity={pop(at + 46)}>NASABAH PENSIUNAN</text>

      <path d="M138 182 Q160 168 184 198" fill="none" stroke={dir.accent} strokeWidth="1.8" strokeDasharray="4 5" strokeOpacity={0.7} />
      <polygon points="186,200 175,197 180,188" fill={dir.accent} opacity={0.85} />
      <text x="158" y="166" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.accent2}>DANA</text>
      {[0, 1, 2, 3].map((i) => {
        const t = (((frame - at) * 0.012 + i * 0.25) % 1 + 1) % 1;
        const x = (1 - t) * (1 - t) * 140 + 2 * (1 - t) * t * 162 + t * t * 186;
        const y = (1 - t) * (1 - t) * 182 + 2 * (1 - t) * t * 170 + t * t * 198;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill={dir.accent} fillOpacity={0.85} stroke={dir.inkDeep} strokeWidth="1.2" />
            <circle cx={x} cy={y} r="1.8" fill={dir.inkDeep} />
          </g>
        );
      })}

      <rect x="176" y="78" width="244" height="204" fill={dir.inkDeep} fillOpacity={0.55} stroke={dir.muted} strokeOpacity={0.3} />
      <text x="186" y="96" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent}>SAHAM GORENGAN</text>
      <text x="410" y="96" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>2008 → 2018</text>
      {[118, 142, 166, 190, 214, 238].map((y) => (
        <line key={y} x1="188" y1={y} x2="408" y2={y} stroke={dir.muted} strokeOpacity={0.16} strokeWidth="1" />
      ))}
      <line x1="188" y1="110" x2="188" y2="242" stroke={dir.muted} strokeOpacity={0.4} strokeWidth="1.2" />
      <line x1="188" y1="242" x2="408" y2="242" stroke={dir.muted} strokeOpacity={0.4} strokeWidth="1.2" />

      {bars.map((bh, i) => {
        const bp = interpolate(frame, [at + 22 + i * 5, at + 42 + i * 5], [0, 1], clamp);
        return <rect key={i} x={204 + i * 22} y={236 - bh * bp} width="7" height={bh * bp} fill={dir.accent2} fillOpacity={0.3} />;
      })}

      <path d={risePath} fill="none" stroke={dir.accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - pRise)} />
      <circle cx="346" cy="118" r="4" fill={dir.accent} opacity={pRise} />
      <text x="346" y="108" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.accent} opacity={pRise}>2017</text>

      <path d={crashPath} fill="none" stroke={dir.danger} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - pCrash)} />
      <circle cx="402" cy="232" r={3.5 + 1.5 * Math.sin((frame - at) * 0.16)} fill={dir.danger} opacity={pCrash} />
      <text x="392" y="210" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger} opacity={pCrash}>2018</text>
      <text x="298" y="270" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>RISIKO TIDAK DIBUKA KE NASABAH</text>

      <text x="436" y="88" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent2}>LINIMASA</text>
      <line x1="444" y1="100" x2="444" y2={107 + (stages.length - 1) * 48} stroke={dir.muted} strokeOpacity={0.4} strokeWidth="1.4" />
      <line x1="444" y1="100" x2="444" y2={Math.max(100, trace)} stroke={dir.accent} strokeWidth="2" opacity={0.85} />
      {stages.map((m, i) => {
        const p = pop(at + 22 + i * 22);
        const y = 104 + i * 48;
        const active = i === curIdx;
        const name = m.chapter.replace(/^BAB\s*·\s*/, "");
        return (
          <g key={m.chapter} opacity={p}>
            {active ? <rect x="434" y={y - 11} width="188" height="31" fill={dir.danger} fillOpacity={0.1} /> : null}
            <rect x="434" y={y - 11} width="2.5" height="31" fill={active ? dir.danger : dir.accent} opacity={active ? 1 : 0.35} />
            <circle cx="444" cy={y + 3} r={active ? 6 : 4} fill={active ? dir.danger : dir.inkDeep} stroke={active ? dir.ivory : dir.muted} strokeWidth={active ? 1.5 : 1.2} />
            <text x="462" y={y} fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={active ? dir.danger : dir.accent2}>{cut(m.dateLabel.toUpperCase(), 22)}</text>
            <text x="462" y={y + 15} fontFamily={FONT.mono} fontSize="10" fill={dir.ivory} opacity={active ? 1 : 0.72}>{cut(name.toUpperCase(), 24)}</text>
          </g>
        );
      })}

      <rect x="176" y="290" width="450" height="47" fill={dir.inkDeep} fillOpacity={0.55} stroke={dir.danger} strokeOpacity={0.35} />
      <text x="188" y="306" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.accent2}>KERUGIAN NEGARA · KEJAGUNG/BPK</text>
      <text x="188" y="329" fontFamily={FONT.serif} fontSize="22" fill={dir.danger}>Rp {shown} triliun</text>
      <text x="613" y="310" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.accent}>VONIS 2020 · 2 × SEUMUR HIDUP</text>
      <text x="613" y="327" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{cut(chapter.headline.toUpperCase(), 34)}</text>
    </Frame>
  );
}
