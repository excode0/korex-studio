"use client";

import React from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { KorexVertical } from "@/remotion/scenes";

/** Player ramping: durasi dihitung server (halaman preview) dan diteruskan
 *  sebagai prop, supaya bundle client tidak perlu menarik seluruh katalog. */
export const VerticalPlayer = React.forwardRef<PlayerRef, { slug: string; durationInFrames: number }>(
  function VerticalPlayer({ slug, durationInFrames }, ref) {
    return (
      <Player
        ref={ref}
        component={KorexVertical}
        inputProps={{ slug }}
        durationInFrames={durationInFrames}
        compositionWidth={1080}
        compositionHeight={1920}
        fps={30}
        controls
        clickToPlay
        doubleClickToFullscreen
        style={{ width: "100%", aspectRatio: "9 / 16", background: "#000" }}
      />
    );
  },
);
