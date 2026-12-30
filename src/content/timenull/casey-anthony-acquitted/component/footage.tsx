import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/casey-anthony.jpg";
import photo2 from "../assets/photos/orlando-florida.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "caseyAnthony": {
    photo: { src: assetUrl(photo1), credit: "Bstodd00", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · CASEY ANTHONY",
    note: "Ibu yang dibebaskan juri 2011 dari dakwaan pembunuhan putrinya Caylee.",
    ready: true,
  },
  "orlandoFlorida": {
    photo: { src: assetUrl(photo2), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · ORLANDO, FLORIDA",
    note: "Kota tempat Caylee terakhir terlihat dan pengadilan Casey Anthony digelar pada 2011.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "caseyAnthony",
  "bab-1": "orlandoFlorida",
  "bab-2": "caseyAnthony",
  "bab-3": "caseyAnthony",
  "bab-4": "caseyAnthony",
  "vonis": "caseyAnthony",
  "sesudahnya": "orlandoFlorida"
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
