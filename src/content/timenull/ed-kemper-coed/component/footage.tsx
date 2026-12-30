import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/edmund-kemper.jpg";
import photo2 from "../assets/photos/santa-cruz-california.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "edmundKemper": {
    photo: { src: assetUrl(photo1), credit: "Santa Cruz County Sheriff's Office Cropped by Zaostao", license: "Public domain", position: "center 18%" },
    label: "TOKOH · EDMUND KEMPER",
    note: "Terpidana delapan pembunuhan Santa Cruz, divonis seumur hidup pada 1973.",
    ready: true,
  },
  "santaCruzCalifornia": {
    photo: { src: assetUrl(photo2), credit: "Don DeBold from San Jose, CA, USA", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · SANTA CRUZ, CALIFORNIA",
    note: "Kawasan kampus tempat Kemper memburu korban pada 1972–1973.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "edmundKemper",
  "bab-1": "santaCruzCalifornia",
  "bab-2": "santaCruzCalifornia",
  "bab-3": "edmundKemper",
  "bab-4": "edmundKemper",
  "vonis": "edmundKemper",
  "sesudahnya": "santaCruzCalifornia"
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
