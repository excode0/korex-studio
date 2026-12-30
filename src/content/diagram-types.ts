import type React from "react";
import type { CaseSeed } from "./types";
import type { Chapter } from "../lib/story";
import type { ArtDirection } from "../remotion/premium/art-direction";

/**
 * Kontrak diagram bespoke per konten.
 *
 * Isolasi konten: SVG + animasi khusus satu kasus tinggal di folder
 * kontennya sendiri (src/content/kriminal/<slug>/component/svg-animation.tsx),
 * dirangkai bersama narasi.tsx + footage.tsx oleh scenes.tsx dan diekspor
 * lewat index.ts — semuanya di folder konten yang sama.
 * Yang dibagi antar-konten HANYA art-direction (palet, font, backdrop)
 * lewat ArtDirection di atas, plus tipe kontrak ini.
 */
export interface CustomDiagramProps {
  c: CaseSeed;
  chapter: Chapter;
  dur: number;
  w: number;
  h: number;
  at?: number;
  dir: ArtDirection;
}

export type CustomDiagramComponent = React.ComponentType<CustomDiagramProps>;
