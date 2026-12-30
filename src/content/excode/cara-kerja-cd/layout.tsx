import React from "react";
import { captionChunks, chapterFrames, type Chapter } from "../../../lib/story";
import { chunkStarts } from "../../../lib/timing";
import type { CaseSeed } from "../../types";
import type { SceneProps } from "../../dossier-types";
import { caseKitFor } from "../../case-diagram-registry";
import { getArtDirection, type ArtDirection } from "../theme";
import { FONT, SAFE } from "../../../remotion/premium/tokens";
import { EXBg, EXMeta, EXKicker, EXHeadline, EXNumbered, EXReveal, EXUnifiedGrade } from "../ui";

/**
 * Layout channel EXCODE — lembar teknis minimal yang rapi.
 * Satu grid rata kiri (60 / 960): headline, pita footage, plate diagram 2:1,
 * lalu catatan teknis. Near Black, crimson sebagai identitas, biru untuk data.
 */

const BRAND = "EXCODE";

function brandTitle(c: CaseSeed): string {
  return c.title.split("—")[0].trim().toUpperCase().slice(0, 26);
}
function sourceCredit(c: CaseSeed): string {
  const pubs = [...new Set(c.sources.slice(0, 2).map((s) => s.publisher.toUpperCase()))];
  return `DOCS: ${pubs.join(", ")}`;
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

function Chrome({ c, dir, chapter, index, total, dur, left, right, sub }: {
  c: CaseSeed; dir: ArtDirection; chapter: Chapter; index: number; total: number; dur: number;
  left: string; right: string; sub?: string;
}) {
  const Narasi = caseKitFor(c.slug)?.Narasi;
  return (
    <>
      <EXBg dir={dir} />
      <EXUnifiedGrade />
      <EXMeta dir={dir} left={left} right={right} sub={sub ?? left} index={index} total={total} dur={dur} />
      {Narasi ? <Narasi c={c} chapter={chapter} dur={dur} dir={dir} /> : null}
      <div style={{
        position: "absolute", left: SAFE.left, right: SAFE.right, bottom: 42, zIndex: 40, display: "flex",
        justifyContent: "space-between", fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: dir.muted,
      }}>
        <div>{BRAND} · TECHNOLOGY EXPLAINED SIMPLY</div>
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
      accent={dir.accent2} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={false}
    />
  );
}

function makeBabScene(c: CaseSeed, chronoIdx: number, chronoCount: number) {
  return function ExcodeBabScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    const step = `${String(chronoIdx + 1).padStart(2, "0")}/${String(Math.max(1, chronoCount)).padStart(2, "0")}`;
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={`BAGIAN ${step}`} sub={`${chapter.chapter} · ${chapter.dateLabel}`} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360, zIndex: 20, background: "rgba(9,9,11,0.55)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360, zIndex: 20, background: "rgba(9,9,11,0.55)", pointerEvents: "none" }} />
        <EXKicker dir={dir} y={146}>{`BAGIAN ${step} — ${chapter.chapter.toUpperCase()}`}</EXKicker>
        <EXHeadline dir={dir} y={180} size={58}>{chapter.headline}</EXHeadline>
        <Footage c={c} chapter={chapter} x={0} y={0} w={1080} h={1920} dir={dir} />
        {true ? (<><EXReveal at={26} style={{ position: "absolute", left: 60, top: 1240, width: 960, height: 360, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={960} h={372} at={40} dir={dir} />
        </EXReveal></>) : null}
      </>
    );
  };
}

function makePrologScene(c: CaseSeed) {
  return function ExcodePrologScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={c.yearLabel} sub={c.subtitle} />
        <EXKicker dir={dir} y={150}>MULAI</EXKicker>
        <EXHeadline dir={dir} y={186} size={60}>{chapter.headline}</EXHeadline>
        <Footage c={c} chapter={{ ...chapter, id: "prolog" }} x={SAFE.left} y={332} w={1020} h={640} dir={dir} />
        <div style={{ position: "absolute", left: SAFE.left, top: 1014, width: 880, zIndex: 22, borderLeft: `4px solid ${dir.accent2}`, paddingLeft: 20 }}>
          <div style={{ height: 3, background: dir.accent2, width: 120, marginBottom: 18 }} />
          <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 27, lineHeight: 1.22, color: dir.ivory }}>
            {c.subtitle}
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.14em", color: dir.muted }}>
            {c.subGenre.toUpperCase()} · {c.yearLabel}
          </div>
        </div>
      </>
    );
  };
}

function makeVerdictScene(c: CaseSeed) {
  return function ExcodeVerdictScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={`OUTPUT · ${chapter.dateLabel}`} sub="KESIMPULAN" />
        <EXKicker dir={dir} y={148}>KESIMPULAN</EXKicker>
        <EXHeadline dir={dir} y={184} size={58}>{chapter.headline}</EXHeadline>
        <EXReveal at={16} style={{ position: "absolute", left: SAFE.left, top: 640, width: SAFE.width, height: 480, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={480} at={30} dir={dir} />
        </EXReveal>
        <div style={{ position: "absolute", left: SAFE.left, top: 1170, width: SAFE.width, zIndex: 22 }}>
          <EXNumbered dir={dir} lines={rows.lines} starts={rows.starts} size={26} />
        </div>
      </>
    );
  };
}

function makeAftermathScene(c: CaseSeed) {
  return function ExcodeAftermathScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={`DAMPAK · ${chapter.dateLabel}`} sub="SETELAHNYA" />
        <EXKicker dir={dir} y={148}>SESUDAHNYA</EXKicker>
        <EXHeadline dir={dir} y={184} size={56}>{chapter.headline}</EXHeadline>
        <Footage c={c} chapter={{ ...chapter, id: "sesudahnya" }} x={SAFE.left} y={390} w={1020} h={342} dir={dir} />
        <div style={{ position: "absolute", left: SAFE.left, top: 776, width: SAFE.width, zIndex: 22 }}>
          <EXNumbered dir={dir} lines={rows.lines} starts={rows.starts} size={26} />
        </div>
        <EXReveal at={50} style={{ position: "absolute", left: 46, top: 1048, width: 720, height: 360, zIndex: 14 }}>
          <Diagram c={c} chapter={chapter} dur={dur} w={720} h={360} at={62} dir={dir} />
        </EXReveal>
      </>
    );
  };
}

function makeSumberScene(c: CaseSeed) {
  return function ExcodeSumberScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right="REFERENSI" sub="SUMBER BACAAN" />
        <EXKicker dir={dir} y={150}>SUMBER</EXKicker>
        <EXHeadline dir={dir} y={186} size={60}>Sumber &amp; referensi</EXHeadline>
        <div style={{ position: "absolute", left: SAFE.left, top: 520, width: SAFE.width, zIndex: 22 }}>
          {c.sources.slice(0, 6).map((s, i) => (
            <EXReveal key={i} at={12 + i * 14} style={{ marginTop: i === 0 ? 0 : 16, marginLeft: i % 2 === 1 ? 48 : 0 }}>
              <div style={{ display: "flex", gap: 18, alignItems: "baseline", borderBottom: "1px solid rgba(245,245,245,0.12)", paddingBottom: 12 }}>
                <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, color: dir.accent, minWidth: 32 }}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 24, lineHeight: 1.22, color: dir.ivory }}>{s.publisher} — {s.label}</div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 13, color: dir.muted, marginTop: 4 }}>{s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
                </div>
              </div>
            </EXReveal>
          ))}
          <div style={{ marginTop: 26, fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.08em", color: dir.accent2 }}>
            &gt; tautannya di atas — cek sendiri.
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
    out[`bab-${i + 1}`] = makeBabScene(c, i, chrono.length);
  });
  return out;
}
