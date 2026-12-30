import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/angarsk-siberia-rusia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "angarskSiberiaRusia": {
    photo: { src: assetUrl(photo1), credit: "Artem Svetlov from Moscow, Russia", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · ANGARSK, SIBERIA RUSIA",
    note: "Kota tempat Popkov memburu korban-korbannya sebagai polisi patroli selama delapan belas tahun.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "angarskSiberiaRusia",
  "bab-1": "angarskSiberiaRusia",
  "bab-2": "angarskSiberiaRusia",
  "bab-3": "angarskSiberiaRusia",
  "bab-4": "angarskSiberiaRusia",
  "vonis": "angarskSiberiaRusia",
  "sesudahnya": "angarskSiberiaRusia"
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
