import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/carl-panzram.jpg";
import photo2 from "../assets/photos/leavenworth-kansas.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "carlPanzram": {
    photo: { src: assetUrl(photo1), credit: "Oregon", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CARL PANZRAM",
    note: "Penjahat yang digantung 1930 setelah menulis pengakuan 21 pembunuhan dari penjara.",
    ready: true,
  },
  "leavenworthKansas": {
    photo: { src: assetUrl(photo2), credit: "Americasroof", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · LEAVENWORTH, KANSAS",
    note: "Penjara federal tempat Panzram menulis pengakuan dan digantung pada 1930.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "carlPanzram",
  "bab-1": "leavenworthKansas",
  "bab-2": "leavenworthKansas",
  "bab-3": "carlPanzram",
  "bab-4": "carlPanzram",
  "vonis": "carlPanzram",
  "sesudahnya": "leavenworthKansas"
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
