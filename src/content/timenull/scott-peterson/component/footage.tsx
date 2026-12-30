import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/modesto-california.jpg";
import photo2 from "../assets/photos/san-francisco-bay.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "modestoCalifornia": {
    photo: { src: assetUrl(photo1), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · MODESTO, CALIFORNIA",
    note: "Rumah & kota tempat Laci dinyatakan hilang 24 Des 2002.",
    ready: true,
  },
  "sanFranciscoBay": {
    photo: { src: assetUrl(photo2), credit: "Copernicus Sentinel-2, ESA", license: "CC BY-SA 3.0 igo", position: "center 50%" },
    label: "ARSIP · SAN FRANCISCO BAY",
    note: "Perairan tempat jasad Laci & Conner ditemukan April 2003.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "modestoCalifornia",
  "bab-1": "sanFranciscoBay",
  "bab-2": "modestoCalifornia",
  "bab-3": "sanFranciscoBay",
  "bab-4": "modestoCalifornia",
  "vonis": "sanFranciscoBay",
  "sesudahnya": "modestoCalifornia"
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
