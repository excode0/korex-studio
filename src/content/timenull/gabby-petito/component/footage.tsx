import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/grand-teton-national-park-wyoming.jpg";
import photo2 from "../assets/photos/moab-utah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "grandTetonNationalParkWyoming": {
    photo: { src: assetUrl(photo1), credit: "Jon Sullivan, PD Photo.", license: "Public domain", position: "center 50%" },
    label: "ARSIP · GRAND TETON NATIONAL PARK, WYOMING",
    note: "Lokasi jasad Petito ditemukan 19 September 2021.",
    ready: true,
  },
  "moabUtah": {
    photo: { src: assetUrl(photo2), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · MOAB, UTAH",
    note: "Lokasi stop bodycam 12 Agustus 2021 — rekaman yang viral.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "grandTetonNationalParkWyoming",
  "bab-1": "moabUtah",
  "bab-2": "grandTetonNationalParkWyoming",
  "bab-3": "moabUtah",
  "bab-4": "grandTetonNationalParkWyoming",
  "bab-5": "moabUtah",
  "vonis": "grandTetonNationalParkWyoming",
  "sesudahnya": "moabUtah"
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
