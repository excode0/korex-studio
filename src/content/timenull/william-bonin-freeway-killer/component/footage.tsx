import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/william-lee-bonin.jpg";
import photo2 from "../assets/photos/california-amerika-serikat.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "williamLeeBonin": {
    photo: { src: assetUrl(photo1), credit: "Los Angeles County Sheriff's Department", license: "Public domain", position: "center 18%" },
    label: "TOKOH · WILLIAM LEE BONIN",
    note: "Freeway Killer California terpidana mati dua pembunuhan utama yang digantung San Quentin pada 1996.",
    ready: true,
  },
  "californiaAmerikaSerikat": {
    photo: { src: assetUrl(photo2), credit: "Johannes Vingboons", license: "Public domain", position: "center 50%" },
    label: "ARSIP · CALIFORNIA, AMERIKA SERIKAT",
    note: "Negara bagian tempat Bonin membunuh setidaknya dua puluh satu pemuda korbannya antara 1968 dan 1980 sebelum ditangkap.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "williamLeeBonin",
  "bab-1": "californiaAmerikaSerikat",
  "bab-2": "californiaAmerikaSerikat",
  "bab-3": "williamLeeBonin",
  "bab-4": "williamLeeBonin",
  "vonis": "californiaAmerikaSerikat",
  "sesudahnya": "williamLeeBonin"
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
