import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo3 from "../assets/photos/tokyo-detention-center.jpg";
import photo4 from "../assets/photos/kantong-plastik-berisi-sarin.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tokyoDetentionCenter": {
    photo: { src: assetUrl(photo3), credit: "Kakidai", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · TOKYO DETENTION CENTER",
    note: "Tempat Asahara dieksekusi 2018.",
    ready: true,
  },
  "kantongPlastikBerisiSarin": {
    photo: { src: assetUrl(photo4), credit: "陸上自衛隊 （ Japan Ground Self-Defense Force ）", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · KANTONG PLASTIK BERISI SARIN",
    note: "Perangkat sederhana yang ditusuk payung di lantai kereta.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tokyoDetentionCenter",
  "bab-1": "tokyoDetentionCenter",
  "bab-2": "tokyoDetentionCenter",
  "bab-3": "kantongPlastikBerisiSarin",
  "bab-4": "tokyoDetentionCenter",
  "bab-5": "tokyoDetentionCenter",
  "vonis": "tokyoDetentionCenter",
  "sesudahnya": "kantongPlastikBerisiSarin"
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
