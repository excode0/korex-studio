import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/david-berkowitz.jpg";
import photo2 from "../assets/photos/new-york-city-dan-yonkers.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "davidBerkowitz": {
    photo: { src: assetUrl(photo1), credit: "Vernun Argus press photographer. 10 August 1977", license: "Public domain", position: "center 18%" },
    label: "TOKOH · DAVID BERKOWITZ",
    note: "Terpidana enam hukuman seumur hidup atas penembakan Son of Sam 1976–77.",
    ready: true,
  },
  "newYorkCityDanYonkers": {
    photo: { src: assetUrl(photo2), credit: "Dllu", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · NEW YORK CITY DAN YONKERS",
    note: "Wilayah serangan Son of Sam selama 1976–1977.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "davidBerkowitz",
  "bab-1": "newYorkCityDanYonkers",
  "bab-2": "newYorkCityDanYonkers",
  "bab-3": "newYorkCityDanYonkers",
  "bab-4": "davidBerkowitz",
  "vonis": "davidBerkowitz",
  "sesudahnya": "newYorkCityDanYonkers"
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
