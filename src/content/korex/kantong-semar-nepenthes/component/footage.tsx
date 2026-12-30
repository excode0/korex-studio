import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kantong-semar-nepenthes.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kantongSemarNepenthes": {
    photo: { src: assetUrl(photo1), credit: "Kleo Marlo Sialongo", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · KANTONG SEMAR NEPENTHES",
    note: "Kantung perangkap daun karnivora tropis yang berisi cairan pencerna penenggelam serangga mangsanya di tanah miskin nutrisinya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kantongSemarNepenthes",
  "bab-1": "kantongSemarNepenthes",
  "bab-2": "kantongSemarNepenthes",
  "bab-3": "kantongSemarNepenthes",
  "bab-4": "kantongSemarNepenthes",
  "vonis": "kantongSemarNepenthes",
  "sesudahnya": "kantongSemarNepenthes"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
