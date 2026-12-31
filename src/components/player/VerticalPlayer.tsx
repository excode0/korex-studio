"use client";

import React from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { KorexVertical } from "@/remotion/scenes";
import type { CaseSeed } from "@/content/types";

/** Player ramping: durasi + seed kasus dihitung server (halaman preview) dan
 *  diteruskan sebagai prop, supaya bundle client tidak perlu menarik seluruh
 *  katalog; layout konten dimuat dinamis per slug di dalam komposisi. */
export const VerticalPlayer = React.forwardRef<PlayerRef, { slug: string; durationInFrames: number; caseSeed?: CaseSeed }>(
  function VerticalPlayer({ slug, durationInFrames, caseSeed }, ref) {
    return (
      <Player
        ref={ref}
        component={KorexVertical}
        inputProps={{ slug, caseSeed }}
        durationInFrames={durationInFrames}
        compositionWidth={1080}
        compositionHeight={1920}
        fps={30}
      controls={false}
      clickToPlay
        doubleClickToFullscreen
        style={{ width: "100%", aspectRatio: "9 / 16", background: "#000" }}
      />
    );
  },
);
