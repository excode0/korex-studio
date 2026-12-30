import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/leonarda-cianciulli.jpg";
import photo2 from "../assets/photos/correggio-italia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "leonardaCianciulli": {
    photo: { src: assetUrl(photo1), credit: "The original uploader was Activism at Italian Wikipedia .", license: "Public domain", position: "center 18%" },
    label: "TOKOH · LEONARDA CIANCIULLI",
    note: "Pembunuh Correggio tiga perempuan yang dinyatakan gila dan ditahan seumur hidup sejak 1946.",
    ready: true,
  },
  "correggioItalia": {
    photo: { src: assetUrl(photo2), credit: "Wikimedia Commons", license: "Public domain", position: "center 50%" },
    label: "ARSIP · CORREGGIO, ITALIA",
    note: "Kota kecil tempat Cianciulli membunuh tiga korbannya di rumahnya pada 1939 hingga 1940.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "leonardaCianciulli",
  "bab-1": "correggioItalia",
  "bab-2": "leonardaCianciulli",
  "bab-3": "correggioItalia",
  "bab-4": "leonardaCianciulli",
  "vonis": "correggioItalia",
  "sesudahnya": "correggioItalia"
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
