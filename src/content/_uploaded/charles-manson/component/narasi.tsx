import React from "react";
import { CaptionTrack } from "../../../../remotion/premium/primitives";
import type { NarasiProps } from "../../../component-types";

/**
 * Modul narasi konten ini. caption/frasa hidup di manifest konten;
 * komponen ini menyambungkan narasi ke primitif caption premium.
 */
export function Narasi({ c, chapter, dur, dir, bottom, maxWidth }: NarasiProps) {
  void c;
  return (
    <CaptionTrack
      chapter={chapter}
      dur={dur}
      accent={dir.accent}
      bottom={bottom}
      maxWidth={maxWidth}
    />
  );
}
