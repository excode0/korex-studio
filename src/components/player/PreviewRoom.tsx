"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { PlayerRef } from "@remotion/player";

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

  useEffect(() => {
    const p = playerRef.current;
    if (!p) return;
    const onFrame = () => setFrame(p.getCurrentFrame());
    p.addEventListener("frameupdate", onFrame);
    return () => p.removeEventListener("frameupdate", onFrame);
  }, [slug]);

  const activeIdx = chapters.reduce((acc, o, i) => (frame >= o.start ? i : acc), 0);
  const jumpTo = (start: number) => {
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(start);
    p.play();
  };

  return (
    <div>
      <div className="player-frame">
        <VerticalPlayer ref={playerRef} slug={slug} durationInFrames={durationInFrames} caseSeed={caseSeed} />
      </div>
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
