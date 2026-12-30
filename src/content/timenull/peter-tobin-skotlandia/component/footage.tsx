import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/glasgow-dan-bathgate-skotlandia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "glasgowDanBathgateSkotlandia": {
    photo: { src: assetUrl(photo1), credit: "瑞丽江的河水", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · GLASGOW DAN BATHGATE, SKOTLANDIA",
    note: "Dua kota tempat pembunuhan Kluk 2006 dan Hamilton 1991 terkait pada Tobin.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "glasgowDanBathgateSkotlandia",
  "bab-1": "glasgowDanBathgateSkotlandia",
  "bab-2": "glasgowDanBathgateSkotlandia",
  "bab-3": "glasgowDanBathgateSkotlandia",
  "bab-4": "glasgowDanBathgateSkotlandia",
  "vonis": "glasgowDanBathgateSkotlandia",
  "sesudahnya": "glasgowDanBathgateSkotlandia"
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
