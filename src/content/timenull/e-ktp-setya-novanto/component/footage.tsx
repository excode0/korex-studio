import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dokumen-proyek-rp-5-9-t.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dokumenProyekRp59T": {
    photo: { src: assetUrl(photo1), credit: "SYAMSURIAL", license: "Public domain", position: "center 50%" },
    label: "ARSIP · DOKUMEN PROYEK RP 5,9 T",
    note: "Nilai kontrak konsorsium e-KTP 2012.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dokumenProyekRp59T",
  "bab-1": "dokumenProyekRp59T",
  "bab-2": "dokumenProyekRp59T",
  "bab-3": "dokumenProyekRp59T",
  "bab-4": "dokumenProyekRp59T",
  "bab-5": "dokumenProyekRp59T",
  "vonis": "dokumenProyekRp59T",
  "sesudahnya": "dokumenProyekRp59T"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
