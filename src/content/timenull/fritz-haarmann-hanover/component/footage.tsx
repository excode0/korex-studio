import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/fritz-haarmann.jpg";
import photo2 from "../assets/photos/hannover-jerman.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "fritzHaarmann": {
    photo: { src: assetUrl(photo1), credit: "zur Druckversion", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · FRITZ HAARMANN",
    note: "Terpidana 24 pembunuhan Hannover yang dieksekusi penggal 1925.",
    ready: true,
  },
  "hannoverJerman": {
    photo: { src: assetUrl(photo2), credit: "H. Helmlechner", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · HANNOVER, JERMAN",
    note: "Kota tempat Haarmann memikat dan membunuh korbannya dari 1918 hingga 1924.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "fritzHaarmann",
  "bab-1": "hannoverJerman",
  "bab-2": "hannoverJerman",
  "bab-3": "fritzHaarmann",
  "bab-4": "fritzHaarmann",
  "vonis": "fritzHaarmann",
  "sesudahnya": "hannoverJerman"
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
