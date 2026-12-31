"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { PlayerRef } from "@remotion/player";

// Player (chunk komposisi penuh) SENGAJA tidak dimuat sampai pengguna menekan
// putar — membuka halaman preview tetap ringan (poster diam ±150 KB).
// Poster digenerate workflow GitHub "Posters Preview" ke public/posters/.
const VerticalPlayer = dynamic(
  () => import("@/components/player/VerticalPlayer").then((m) => m.VerticalPlayer),
  {
    ssr: false,
    loading: () => (
      <div style={{ aspectRatio: "9/16", display: "grid", placeItems: "center", background: "#0a0e13", fontFamily: "var(--display)", letterSpacing: "0.2em", color: "var(--fog)" }}>
        MEMUAT PLAYER…
      </div>
    ),
  },
);

export interface PreviewChapter {
  id: string;
  chapter: string;
  headline: string;
  dateLabel: string;
  start: number;
}

export function PreviewRoom({
  slug,
  durationInFrames,
  chapters,
  caseSeed,
}: {
  slug: string;
  durationInFrames: number;
  chapters: PreviewChapter[];
  caseSeed: import("@/content/types").CaseSeed;
}) {
  const playerRef = useRef<PlayerRef>(null);
  const [frame, setFrame] = useState(0);
  const [started, setStarted] = useState(false);
  const [posterOk, setPosterOk] = useState(true);
  const pendingSeek = useRef<number | null>(null);

  useEffect(() => {
    if (!started) return;
    const p = playerRef.current;
    if (!p) return;
    const onFrame = () => setFrame(p.getCurrentFrame());
    p.addEventListener("frameupdate", onFrame);
    return () => p.removeEventListener("frameupdate", onFrame);
  }, [slug, started]);

  // Klik bab sebelum poster diputar: mulai player lalu lompat setelah mount.
  useEffect(() => {
    if (!started || pendingSeek.current === null) return;
    let tries = 0;
    const timer = setInterval(() => {
      const p = playerRef.current;
      if (p && pendingSeek.current !== null) {
        p.seekTo(pendingSeek.current);
        p.play();
        pendingSeek.current = null;
        clearInterval(timer);
      } else if (++tries > 40) {
        clearInterval(timer);
      }
    }, 300);
    return () => clearInterval(timer);
  }, [started]);

  const activeIdx = chapters.reduce((acc, o, i) => (frame >= o.start ? i : acc), 0);

  // Mode langkah frame: hanya frame yang diklik yang dievaluasi — tidak ada
  // pemutaran kontinu 30 fps yang membebani perangkat saat memeriksa konten.
  const stepBy = (delta: number) => {
    const p = playerRef.current;
    if (!p) return;
    p.pause();
    const target = Math.max(0, Math.min(durationInFrames - 1, frame + delta));
    p.seekTo(target);
    setFrame(target);
  };
  const scrubTo = (value: number) => {
    const p = playerRef.current;
    if (!p) return;
    p.pause();
    p.seekTo(value);
    setFrame(value);
  };

  const jumpTo = (start: number) => {
    if (!started) {
      pendingSeek.current = start;
      setStarted(true);
      return;
    }
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(start);
    p.play();
  };

  return (
    <div>
      <div className="player-frame">
        {started ? (
          <VerticalPlayer ref={playerRef} slug={slug} durationInFrames={durationInFrames} caseSeed={caseSeed} />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Putar preview ${caseSeed.title}`}
            style={{
              position: "relative", width: "100%", aspectRatio: "9/16", display: "block",
              background: "#0a0e13", border: "none", padding: 0, cursor: "pointer", overflow: "hidden",
            }}
          >
            {posterOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/posters/${slug}.jpg`}
                alt={`Poster preview ${caseSeed.title}`}
                onError={() => setPosterOk(false)}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
                <span>
                  <span style={{ display: "block", fontFamily: "var(--display)", letterSpacing: "0.14em", color: "var(--fog)", fontSize: 13 }}>
                    POSTER BELUM TERSEDIA
                  </span>
                  <span style={{ display: "block", marginTop: 10, fontFamily: "var(--display)", fontSize: 22, color: "var(--ivory, #f2efe9)", lineHeight: 1.3 }}>
                    {caseSeed.title}
                  </span>
                </span>
              </span>
            )}
            <span style={{
              position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
              display: "grid", placeItems: "center", width: 92, height: 92, borderRadius: "50%",
              background: "rgba(10,14,19,0.82)", color: "#fff", fontSize: 34, lineHeight: 1,
              border: "1px solid rgba(255,255,255,0.35)", boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            }}>
              ▶
            </span>
            <span style={{
              position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center",
              fontFamily: "var(--display)", letterSpacing: "0.18em", fontSize: 12, color: "#fff",
            }}>
              PUTAR PREVIEW
            </span>
          </button>
        )}
      </div>
      {started ? (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 12 }} aria-label="Kontrol langkah frame">
          <button type="button" className="chip" onClick={() => stepBy(-150)} title="Mundur 5 detik (150 frame)">⏮ −5s</button>
          <button type="button" className="chip" onClick={() => stepBy(-30)} title="Mundur 1 detik (30 frame)">◀ −1s</button>
          <button type="button" className="chip" onClick={() => stepBy(-1)} title="Mundur 1 frame">‹ 1f</button>
          <button
            type="button"
            className="chip"
            onClick={() => {
              const p = playerRef.current;
              if (!p) return;
              if (p.isPlaying()) p.pause();
              else p.play();
            }}
            title="Putar / jeda"
          >
            ▶ / ⏸
          </button>
          <button type="button" className="chip" onClick={() => stepBy(1)} title="Maju 1 frame">1f ›</button>
          <button type="button" className="chip" onClick={() => stepBy(30)} title="Maju 1 detik (30 frame)">1s ▶</button>
          <button type="button" className="chip" onClick={() => stepBy(150)} title="Maju 5 detik (150 frame)">5s ⏭</button>
          <span style={{ fontFamily: "var(--mono, monospace)", fontSize: 12, opacity: 0.85 }}>
            frame {frame}/{durationInFrames - 1}
          </span>
        </div>
      ) : null}
      {started ? (
        <input
          type="range"
          min={0}
          max={Math.max(0, durationInFrames - 1)}
          value={frame}
          onChange={(e) => scrubTo(Number(e.target.value))}
          aria-label="Gosok timeline per frame"
          style={{ width: "100%", marginTop: 8 }}
        />
      ) : null}
      <div className="chaplist" aria-label="Daftar bab">
        {chapters.map((ch, i) => (
          <button
            key={ch.id}
            type="button"
            className={i === activeIdx ? "on" : ""}
            onClick={() => jumpTo(ch.start)}
          >
            <span>{ch.chapter} — {ch.headline}</span>
            <small>{ch.dateLabel}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
