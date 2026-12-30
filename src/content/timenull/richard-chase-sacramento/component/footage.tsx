import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/richard-chase.jpg";
import photo2 from "../assets/photos/sacramento-california.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "richardChase": {
    photo: { src: assetUrl(photo1), credit: "Sacramento Police Department booking officer. January 28, 1978", license: "Public domain", position: "center 18%" },
    label: "TOKOH · RICHARD CHASE",
    note: "Terpidana enam pembunuhan Sacramento 1977–78, wafat 1980 di penjara.",
    ready: true,
  },
  "sacramentoCalifornia": {
    photo: { src: assetUrl(photo2), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · SACRAMENTO, CALIFORNIA",
    note: "Kota tempat rangkaian serangan Desember 1977–Januari 1978 terjadi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "richardChase",
  "bab-1": "sacramentoCalifornia",
  "bab-2": "sacramentoCalifornia",
  "bab-3": "richardChase",
  "bab-4": "richardChase",
  "vonis": "richardChase",
  "sesudahnya": "richardChase"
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
