import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/louisa-dunne.jpg";
import photo2 from "../assets/photos/easton-bristol.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "louisaDunne": {
    photo: { src: assetUrl(photo1), credit: "Bill Boaden", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · LOUISA DUNNE",
    note: "Korban pembunuhan Bristol 1967 yang kasusnya menjadi cold case terlama yang terungkap di Inggris.",
    ready: true,
  },
  "eastonBristol": {
    photo: { src: assetUrl(photo2), credit: "Derek Harper", license: "CC BY-SA 2.0", position: "center 50%" },
    label: "ARSIP · EASTON, BRISTOL",
    note: "Rumah korban di Britannia Road tempat sidik telapak parsial ditemukan di bingkai jendela.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "louisaDunne",
  "bab-1": "eastonBristol",
  "bab-2": "louisaDunne",
  "bab-3": "eastonBristol",
  "bab-4": "louisaDunne",
  "vonis": "louisaDunne",
  "sesudahnya": "louisaDunne"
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
