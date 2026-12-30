import React from "react";
import { captionChunks, chapterFrames, type Chapter } from "../../../lib/story";
import { chunkStarts } from "../../../lib/timing";
import type { CaseSeed } from "../../types";
import type { SceneProps } from "../../dossier-types";
import { caseKitFor } from "../../case-diagram-registry";
import { getArtDirection, verdictStamp, type ArtDirection } from "../theme";
import { FONT } from "../../../remotion/premium/tokens";
import { TNBg, TNMeta, TNKicker, TNHeadline, TNPanel, TNNumbered, TNReveal, TNUnifiedGrade } from "../ui";

/**
 * Layout channel TIME NULL — noir berkas kasus sinematik.
 * Struktur khas (berbeda dari KOREX): bukti footage tampil lebih dulu sebagai bingkai lebar,
 * catatan mesin-tik di kertas dossier lavender menumpuk di tepi bingkai, diagram arsip di bawah.
 * Prolog berupa bingkai footage penuh dengan headline menimpa di pita gelap.
 * Hanya hitam dan ungu.
 */

const BRAND = "TIME NULL";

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

function Chrome({ c, dir, chapter, index, total, dur, left, right, sub }: {
  c: CaseSeed; dir: ArtDirection; chapter: Chapter; index: number; total: number; dur: number;
  left: string; right: string; sub?: string;
}) {
  const Narasi = caseKitFor(c.slug)?.Narasi;
  return (
    <>
      <TNBg dir={dir} />
      <TNUnifiedGrade />
      <TNMeta dir={dir} left={left} right={right} sub={sub ?? left} index={index} total={total} dur={dur} />
      {Narasi ? <Narasi c={c} chapter={chapter} dur={dur} dir={dir} /> : null}
      <div style={{
        position: "absolute", left: 70, right: 70, bottom: 42, zIndex: 40, display: "flex",
        justifyContent: "space-between", fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.14em", color: dir.muted,
      }}>
        <div>{BRAND} · BEYOND TIME. BEYOND REALITY.</div>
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
      accent={dir.accent} panelColor="#0D0B16" zoomTo={dir.zoomTo} pan={false}
    />
  );
}

function makeBabScene(c: CaseSeed) {
  return function TimeNullBabScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={`ARSIP · ${chapter.dateLabel}`} sub={chapter.chapter} />
        <TNKicker dir={dir} y={140}>{`BERKAS ${String(index + 1).padStart(2, "0")} · ${chapter.chapter.toUpperCase()}`}</TNKicker>
        <TNHeadline dir={dir} y={176} size={52}>{chapter.headline}</TNHeadline>
        <Footage c={c} chapter={chapter} x={64} y={380} w={430} h={760} dir={dir} />
        {Number(chapter.id.replace("bab-", "")) % 2 === 1 ? (<><TNReveal at={26} style={{ position: "absolute", left: 530, top: 400, width: 470, height: 260, zIndex: 14 }}>
          <TNPanel dir={dir}>
            <div style={{ position: "relative", height: "100%" }}>
              <Diagram c={c} chapter={chapter} dur={dur} w={440} h={232} at={40} dir={dir} />
            </div>
          </TNPanel>
        </TNReveal></>) : null}
        <div style={{ position: "absolute", left: 530, top: 680, width: 470, zIndex: 22 }}><TNNumbered dir={dir} rows={rows} size={24} /></div>
      </>
    );
  };
}

function makePrologScene(c: CaseSeed) {
  return function TimeNullPrologScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right={c.yearLabel} sub={c.subtitle} />
        <Footage c={c} chapter={{ ...chapter, id: "prolog" }} x={0} y={134} w={1080} h={950} dir={dir} />
        <div style={{
          position: "absolute", left: 0, right: 0, top: 760, height: 300, zIndex: 15,
          background: "rgba(7,6,12,0.92)", borderTop: `2px solid ${dir.accent}`,
          borderBottom: "1px solid rgba(242,239,233,0.10)",
        }} />
        <TNKicker dir={dir} y={802}>PROLOG</TNKicker>
        <TNHeadline dir={dir} y={840} size={56}>{chapter.headline}</TNHeadline>
        <div style={{ position: "absolute", left: 160, right: 160, top: 1116, zIndex: 22, textAlign: "center" }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.16em", lineHeight: 1.7, color: dir.accent2 }}>
            {c.subtitle.toUpperCase()}
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.serif, fontSize: 28, lineHeight: 1.28, color: dir.muted }}>
            {c.subGenre}
          </div>
        </div>
      </>
    );
  };
}

function makeVerdictScene(c: CaseSeed) {
  return function TimeNullVerdictScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    const stampText = verdictStamp(c);
    const unsolved = c.status === "belum-terpecahkan";
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={stampText} right={`BERKAS · ${chapter.dateLabel}`} sub={stampText} />
        <TNKicker dir={dir} y={148}>{stampText}</TNKicker>
        <TNHeadline dir={dir} y={184} size={58}>{chapter.headline}</TNHeadline>
        <TNReveal at={10} style={{ position: "absolute", left: 136, top: 380, width: 820, zIndex: 18, transform: "rotate(-1.4deg)" }}>
          <div style={{
            minHeight: 380, background: dir.paper, color: dir.paperInk, padding: "26px 34px 22px",
            boxSizing: "border-box", display: "flex", flexDirection: "column",
            boxShadow: "12px 12px 0 rgba(155,123,240,0.34)", borderTop: `8px solid ${dir.accent}`,
          }}>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: "rgba(25,22,32,0.6)" }}>
              {unsolved ? "VISUALISASI STATUS KASUS — BUKAN PUTUSAN" : "VISUALISASI AMAR PUTUSAN — BUKAN SALINAN RESMI"}
            </div>
            <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 13.5, letterSpacing: "0.04em", color: "rgba(25,22,32,0.58)" }}>{chapter.dateLabel}</div>
            <div style={{ height: 2, background: "rgba(25,22,32,0.32)", margin: "16px 0 18px" }} />
            <TNNumbered dir={dir} rows={rows} dark={false} size={26} />
            <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(25,22,32,0.45)" }}>
              STATUS HUKUM LENGKAP DI BAB SUMBER &amp; RISET
            </div>
          </div>
        </TNReveal>
        {(c.status === "vonis-inkrah" || c.status === "historis") ? (<div style={{
          position: "absolute", right: 84, top: 690, zIndex: 26, transform: "rotate(-5deg)",
          border: `4px solid ${dir.accent}`, color: dir.accent, padding: "8px 16px", background: "rgba(7,6,12,0.86)",
        }}>
          <div style={{ fontFamily: FONT.serif, fontSize: 32, lineHeight: 1, letterSpacing: "0.04em" }}>{stampText}</div>
          <div style={{ marginTop: 4, fontFamily: FONT.mono, fontWeight: 700, fontSize: 10.5, letterSpacing: "0.1em" }}>{chapter.dateLabel.toUpperCase().slice(0, 36)}</div>
        </div>) : null}
        <TNReveal at={70} style={{ position: "absolute", left: 96, top: 950, width: 900, height: 490, zIndex: 14, transform: "rotate(0.5deg)" }}>
          <TNPanel dir={dir}>
            <div style={{ position: "relative", height: "100%" }}>
              <Diagram c={c} chapter={chapter} dur={dur} w={874} h={464} at={86} dir={dir} />
            </div>
          </TNPanel>
        </TNReveal>
      </>
    );
  };
}

function makeAftermathScene(c: CaseSeed) {
  return function TimeNullAftermathScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStarts(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left="SESUDAHNYA" right={`ARSIP · ${chapter.dateLabel}`} sub="SESUDAHNYA" />
        <TNKicker dir={dir} y={148}>SESUDAHNYA</TNKicker>
        <TNHeadline dir={dir} y={186} size={56}>{chapter.headline}</TNHeadline>
        <Footage c={c} chapter={{ ...chapter, id: "sesudahnya" }} x={596} y={424} w={420} h={590} dir={dir} />
        <TNReveal at={54} style={{ position: "absolute", left: 110, top: 1070, width: 900, height: 390, zIndex: 14 }}>
          <TNPanel dir={dir}>
            <div style={{ position: "relative", height: "100%" }}>
              <Diagram c={c} chapter={chapter} dur={dur} w={874} h={364} at={66} dir={dir} />
            </div>
          </TNPanel>
        </TNReveal>
      </>
    );
  };
}

function makeSumberScene(c: CaseSeed) {
  return function TimeNullSumberScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={brandTitle(c)} right="DAFTAR RUJUKAN" sub="SUMBER" />
        <TNKicker dir={dir} y={158}>RUJUKAN</TNKicker>
        <TNHeadline dir={dir} y={196} size={62}>Bahan bacaannya</TNHeadline>
        <TNReveal at={10} style={{ position: "absolute", left: 110, top: 556, width: 860, zIndex: 22, transform: "rotate(-1.2deg)" }}>
          <div style={{
            background: dir.paper, color: dir.paperInk, padding: "26px 36px 24px",
            boxSizing: "border-box", boxShadow: "12px 12px 0 rgba(155,123,240,0.34)", borderTop: `8px solid ${dir.accent}`,
          }}>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.22em", color: "rgba(25,22,32,0.58)", marginBottom: 14 }}>
              DAFTAR BERKAS RUJUKAN
            </div>
            {c.sources.slice(0, 6).map((s, i) => (
              <TNReveal key={i} at={12 + i * 14} style={{ marginTop: i === 0 ? 0 : 14 }}>
                <div style={{ display: "flex", gap: 18, alignItems: "baseline", borderBottom: "1px dashed rgba(25,22,32,0.24)", paddingBottom: 12 }}>
                  <div style={{ fontFamily: FONT.serif, fontSize: 28, color: dir.accent, minWidth: 42 }}>{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 21, lineHeight: 1.28, color: dir.paperInk }}>{s.publisher} — {s.label}</div>
                    <div style={{ fontFamily: FONT.mono, fontSize: 13, color: "rgba(25,22,32,0.55)", marginTop: 4 }}>{s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
                  </div>
                </div>
              </TNReveal>
            ))}
            <div style={{ marginTop: 22, fontFamily: FONT.serif, fontSize: 26, lineHeight: 1.3, color: "rgba(25,22,32,0.72)", textAlign: "center" }}>
              Semua tautannya ada di sini.
            </div>
          </div>
        </TNReveal>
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
