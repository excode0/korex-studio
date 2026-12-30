import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/albert-hamilton-fish.jpg";
import photo2 from "../assets/photos/sing-sing-new-york.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "albertHamiltonFish": {
    photo: { src: assetUrl(photo1), credit: "Wikimedia Commons", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ALBERT HAMILTON FISH",
    note: "Terpidana mati atas pembunuhan Grace Budd, dieksekusi Sing Sing 1936.",
    ready: true,
  },
  "singSingNewYork": {
    photo: { src: assetUrl(photo2), credit: "Original uploader was Brett Weinstein ( Nrbelex ) at en.wikipedia", license: "CC BY-SA 2.5", position: "center 50%" },
    label: "ARSIP · SING SING, NEW YORK",
    note: "Penjara tempat Fish dieksekusi pada Januari 1936 setelah vonis 1935.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "albertHamiltonFish",
  "bab-1": "singSingNewYork",
  "bab-2": "albertHamiltonFish",
  "bab-3": "albertHamiltonFish",
  "bab-4": "singSingNewYork",
  "vonis": "albertHamiltonFish",
  "sesudahnya": "singSingNewYork"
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
