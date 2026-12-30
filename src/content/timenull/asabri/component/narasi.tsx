import React from "react";
import type { Chapter } from "../../../../lib/story";
import { CaptionTrack } from "./primitives";

/** Narasi konten dossier ini: caption tersambung ke primitif narasi lokal. */
export function Narasi({ chapter, dur, bottom = 220, maxWidth }: { chapter: Chapter; dur: number; bottom?: number; maxWidth?: number }) {
  return <CaptionTrack chapter={chapter} dur={dur} bottom={bottom} maxWidth={maxWidth} />;
}
