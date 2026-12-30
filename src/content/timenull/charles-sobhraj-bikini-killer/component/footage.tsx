import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/charles-sobhraj.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "charlesSobhraj": {
    photo: { src: assetUrl(photo1), credit: "Frederick Noronha fredericknoronha1@gmail.com", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · CHARLES SOBHRAJ",
    note: "Bikini Killer Asia terpidana seumur hidup Nepal atas pembunuhan Bronzich yang dibebaskan deportasi Prancis pada 2022.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "charlesSobhraj",
  "bab-1": "charlesSobhraj",
  "bab-2": "charlesSobhraj",
  "bab-3": "charlesSobhraj",
  "bab-4": "charlesSobhraj",
  "vonis": "charlesSobhraj",
  "sesudahnya": "charlesSobhraj"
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
