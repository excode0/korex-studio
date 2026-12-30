import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/deli-serdang-sumatera-utara.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "deliSerdangSumateraUtara": {
    photo: { src: assetUrl(photo1), credit: "Christian Advs Sltg", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · DELI SERDANG, SUMATERA UTARA",
    note: "Kabupaten tempat Suradji membunuh dan mengubur korban-korbannya di sekitar rumahnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "deliSerdangSumateraUtara",
  "bab-1": "deliSerdangSumateraUtara",
  "bab-2": "deliSerdangSumateraUtara",
  "bab-3": "deliSerdangSumateraUtara",
  "bab-4": "deliSerdangSumateraUtara",
  "vonis": "deliSerdangSumateraUtara",
  "sesudahnya": "deliSerdangSumateraUtara"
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
