import React from "react";
import { captionChunks, chapterFrames, type Chapter } from "../../../lib/story";
import { chunkStarts } from "../../../lib/timing";
import type { CaseSeed } from "../../types";
import type { SceneProps } from "../../dossier-types";
import { caseKitFor } from "../../case-diagram-registry";
import { getArtDirection, type ArtDirection } from "../theme";
import { FONT, SAFE } from "../../../remotion/premium/tokens";
import { KOBg, KOMeta, KOKicker, KOHeadline, KOText, KOReveal, KOUnifiedGrade } from "../ui";

/**
 * Layout channel KOREX — majalah editorial hangat.
 * Halaman Warm Cream, tinta Deep Navy, penanda Soft Flame Orange.
 * Headline display besar, bidang visual navy membulat, poin editorial rata kiri.
 */

const BRAND = "KOREX";

function brandTitle(c: CaseSeed): string {
  return c.title.split("—")[0].trim().toUpperCase().slice(0, 26);
}
function sourceCredit(c: CaseSeed): string {
  const pubs = [...new Set(c.sources.slice(0, 2).map((s) => s.publisher.toUpperCase()))];
  return `SUMBER: ${pubs.join(", ")}`;
}
function lineStarts(chapter: Chapter, dur: number): number[] {
  const starts = chunkStarts(chapter.lines, dur);
  let acc = 0;
  return chapter.lines.map((line) => {
    const s = starts[acc] ?? 0;
    acc += captionChunks([line]).length;
    return s;
  });
}
function visualRows(c: CaseSeed, chapter: Chapter, ls: number[]): { lines: string[]; starts: number[] } {
  const kp = caseKitFor(c.slug)?.keyPoints?.[chapter.id];
  if (kp?.length) {
    const starts = kp.map((_, i) => (ls[Math.min(i, Math.max(0, ls.length - 1))] ?? 0) + (i >= ls.length ? (i - ls.length + 1) * 24 : 0));
    return { lines: kp, starts };
  }
  return { lines: chapter.lines, starts: ls };
}

function BigNumber({ dir, index }: { dir: ArtDirection; index: number }) {
  return (
    <div style={{
      position: "absolute", right: 44, top: 110, zIndex: 8,
      fontFamily: FONT.display, fontWeight: 800, fontSize: 250, lineHeight: 1, color: dir.accent, opacity: 0.9,
    }}>{String(index + 1).padStart(2, "0")}</div>
  );
}

function Chrome({ c, dir, chapter, index, total, dur, left, right, sub }: {
  c: CaseSeed; dir: ArtDirection; chapter: Chapter; index: number; total: number; dur: number;
  left: string; right: string; sub?: string;
}) {
  const Narasi = caseKitFor(c.slug)?.Narasi;
  return (
    <>
      <KOBg dir={dir} />
      <KOUnifiedGrade />
      <KOMeta dir={dir} left={left} right={right} sub={sub ?? left} index={index} total={total} dur={dur} />
      {Narasi ? <Narasi c={c} chapter={chapter} dur={dur} dir={dir} /> : null}
      <div style={{
        position: "absolute", left: SAFE.left, right: SAFE.right, bottom: 50, zIndex: 40, display: "flex",
        justifyContent: "space-between", fontFamily: FONT.mono, fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", color: dir.ink,
      }}>
        <div>{BRAND} · KARENA DUNIA PENUH CERITA</div>
        <div>{sourceCredit(c)}</div>
      </div>
    </>
  );
}

function Diagram({ c, chapter, dur, w, h, at, dir }: { c: CaseSeed; chapter: Chapter; dur: number; w: number; h: number; at: number; dir: ArtDirection }) {
  const Custom = caseKitFor(c.slug)?.Diagram;
  if (!Custom) return null;
  return <Custom c={c} chapter={chapter} dur={dur} w={w} h={h} at={at} dir={dir} />;
}

function Footage({ c, chapter, x, y, w, h, dir }: {
  c: CaseSeed; chapter: Chapter; x: number; y: number; w: number; h: number; dir: ArtDirection;
}) {
  const F = caseKitFor(c.slug)?.Footage;
  if (!F) return null;
  return (
    <F
      c={c} chapter={chapter} salt={0} chapterId={chapter.id}
      x={x} y={y} w={w} h={h} delay={8}
      title={chapter.headline} description={chapter.dateLabel}
      accent={dir.accent} panelColor={dir.inkDeep} zoomTo={dir.zoomTo} pan={false}
    />
  );
}

function makeBabScene(c: CaseSeed) {
  return function KorexBabScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={chapter.dateLabel} sub={chapter.chapter} />
        <KOKicker dir={dir} y={148}>{chapter.chapter}</KOKicker>
        <KOHeadline dir={dir} y={202} size={60}>{chapter.headline}</KOHeadline>
        {Number(chapter.id.replace("bab-", "")) % 2 === 1 ? (<><KOReveal at={14} style={{ position: "absolute", left: 520, top: 450, width: 500, height: 265, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={470} h={237} at={28} dir={dir} />
        </KOReveal></>) : null}
        <div style={{ position: "absolute", left: 520, top: 720, width: 500, zIndex: 22 }}><KOText dir={dir} lines={rows.lines} starts={rows.starts} size={26} /></div>
        <Footage c={c} chapter={chapter} x={SAFE.left} y={430} w={430} h={760} dir={dir} />
      </>
    );
  };
}

function makePrologScene(c: CaseSeed) {
  return function KorexPrologScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={c.yearLabel} sub={c.subtitle} />
        <KOKicker dir={dir} y={160}>PROLOG</KOKicker>
        <KOHeadline dir={dir} y={226} size={62}>{chapter.headline}</KOHeadline>
        <Footage c={c} chapter={{ ...chapter, id: "prolog" }} x={96} y={444} w={900} h={700} dir={dir} />
        <div style={{ position: "absolute", left: SAFE.left, top: 1194, width: 760, zIndex: 22, borderLeft: `6px solid ${dir.accent}`, paddingLeft: 22 }}>
          <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 25, lineHeight: 1.25, color: dir.ink }}>
            {c.subtitle}
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.12em", color: dir.accent }}>
            {c.subGenre.toUpperCase()}
          </div>
        </div>
      </>
    );
  };
}

function makeVerdictScene(c: CaseSeed) {
  return function KorexVerdictScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={chapter.dateLabel} sub="JAWABAN" />
        <div style={{
          position: "absolute", right: 56, top: 160, width: 138, height: 138, borderRadius: 999,
          background: dir.accent, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT.display, fontWeight: 800, fontSize: 25, color: dir.paperInk, letterSpacing: "0.02em",
          transform: "rotate(-8deg)",
        }}>JAWABAN</div>
        <KOKicker dir={dir} y={148}>JAWABANNYA</KOKicker>
        <div style={{ position: "absolute", left: SAFE.left, top: 202, width: 700, zIndex: 23 }}><KOHeadline dir={dir} y={0} size={62}>{chapter.headline}</KOHeadline></div>
        <KOReveal at={16} style={{ position: "absolute", left: SAFE.left, top: 392, width: SAFE.width, height: 520, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={520} at={32} dir={dir} />
        </KOReveal>
        <div style={{ position: "absolute", left: SAFE.left, top: 950, width: SAFE.width, zIndex: 22 }}>
          <KOText dir={dir} lines={rows.lines} starts={rows.starts} size={31} />
        </div>
      </>
    );
  };
}

function makeAftermathScene(c: CaseSeed) {
  return function KorexAftermathScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={chapter.dateLabel} sub="SESUDAHNYA" />
        <KOKicker dir={dir} y={146}>SESUDAHNYA</KOKicker>
        <KOHeadline dir={dir} y={194} size={58}>{chapter.headline}</KOHeadline>
        <Footage c={c} chapter={{ ...chapter, id: "sesudahnya" }} x={SAFE.left} y={410} w={SAFE.width} h={470} dir={dir} />
        <div style={{ position: "absolute", left: SAFE.left, top: 920, width: SAFE.width, zIndex: 22 }}>
          <KOText dir={dir} lines={rows.lines} starts={rows.starts} size={29} />
        </div>
        <KOReveal at={50} style={{ position: "absolute", left: 156, top: 1172, width: 768, height: 330, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={768} h={330} at={62} dir={dir} />
        </KOReveal>
      </>
    );
  };
}

function makeSumberScene(c: CaseSeed) {
  return function KorexSumberScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right="CATATAN SUMBER" sub="SUMBER BACAAN" />
        <KOKicker dir={dir} y={170}>RUJUKAN</KOKicker>
        <KOHeadline dir={dir} y={214} size={64}>Sumber lengkapnya</KOHeadline>
        <div style={{ position: "absolute", left: SAFE.left, top: 410, width: SAFE.width, zIndex: 22 }}>
          {c.sources.slice(0, 6).map((s, i) => (
            <KOReveal key={i} at={12 + i * 14} style={{ marginTop: i === 0 ? 0 : 26, marginLeft: i % 2 === 1 ? 46 : 0 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "baseline", borderBottom: `2px solid ${dir.ink}`, paddingBottom: 16 }}>
                <div style={{
                  fontFamily: FONT.display, fontWeight: 800, fontSize: 22, color: dir.paperInk,
                  background: i % 2 === 0 ? dir.accent : dir.accent2, borderRadius: 999,
                  width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center", flex: "none",
                }}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 26, lineHeight: 1.2, color: dir.ink }}>{s.publisher} — {s.label}</div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 14, color: dir.ink, opacity: 0.65, marginTop: 4 }}>{s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
                </div>
              </div>
            </KOReveal>
          ))}
          <div style={{ marginTop: 38, fontFamily: FONT.display, fontWeight: 800, fontSize: 26, lineHeight: 1.35, color: dir.ink }}>
            Semua tautannya ada di daftar ini.
          </div>
        </div>
      </>
    );
  };
}

export function makeScenes(c: CaseSeed): Record<string, React.ComponentType<SceneProps>> {
  const chrono = c.premiumChapters ?? c.milestones;
  const out: Record<string, React.ComponentType<SceneProps>> = {
    prolog: makePrologScene(c),
    vonis: makeVerdictScene(c),
    sesudahnya: makeAftermathScene(c),
    sumber: makeSumberScene(c),
  };
  chrono.forEach((_ch, i) => {
    out[`bab-${i + 1}`] = makeBabScene(c);
  });
  return out;
}
