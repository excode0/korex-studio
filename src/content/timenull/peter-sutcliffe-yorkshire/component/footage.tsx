import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/leeds-dan-bradford-inggris.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "leedsDanBradfordInggris": {
    photo: { src: assetUrl(photo1), credit: "Lad 2011", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LEEDS DAN BRADFORD, INGGRIS",
    note: "Kota-kota utara Inggris tempat rangkaian 1975–1980 terjadi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "leedsDanBradfordInggris",
  "bab-1": "leedsDanBradfordInggris",
  "bab-2": "leedsDanBradfordInggris",
  "bab-3": "leedsDanBradfordInggris",
  "bab-4": "leedsDanBradfordInggris",
  "vonis": "leedsDanBradfordInggris",
  "sesudahnya": "leedsDanBradfordInggris"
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
