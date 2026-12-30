import type React from "react";
import type { CaseSeed } from "./types";
import type { Chapter } from "../lib/story";
import type { ArtDirection } from "../remotion/premium/art-direction";
import type { FootagePlate } from "../remotion/premium/primitives";
import type { CustomDiagramComponent } from "./diagram-types";

/**
 * Kontrak lima berkas komponen per konten:
 *   component/index.ts          -> ekspor publik kit
 *   component/scenes.tsx        -> merangkai svg-animation + narasi + footage
 *   component/svg-animation.tsx -> ilustrasi/animasi SVG khas konten
 *   component/narasi.tsx        -> narasi/caption khas konten
 *   component/footage.tsx       -> pemilih/pemutar footage khas konten
 */
export interface NarasiProps {
  c: CaseSeed;
  chapter: Chapter;
  dur: number;
  dir: ArtDirection;
  bottom?: number;
  maxWidth?: number;
}

export type FootageProps = Omit<
  React.ComponentProps<typeof FootagePlate>,
  "slug" | "chapterId" | "photo" | "label" | "note"
> & {
  c: CaseSeed;
  chapter: Chapter;
  chapterId?: string;
  salt?: number;
};

export interface ContentKit {
  Diagram: CustomDiagramComponent;
  Narasi: React.ComponentType<NarasiProps>;
  Footage: React.ComponentType<FootageProps>;
  /** Poin visual ringkas per bab; menggantikan paragraf narasi di layar (VO tidak berubah). */
  keyPoints?: Record<string, string[]>;
}
