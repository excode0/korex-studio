import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jose-dan-kitty-menendez.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "joseDanKittyMenendez": {
    photo: { src: assetUrl(photo1), credit: "These pictures are mugshots taken by the Richard J. Donovan Correctional Facility in San Diego, California.", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JOSE DAN KITTY MENENDEZ",
    note: "Pasangan orang tua Beverly Hills yang dibunuh pada 20 Agustus 1989 di rumah mereka.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "joseDanKittyMenendez",
  "bab-1": "joseDanKittyMenendez",
  "bab-2": "joseDanKittyMenendez",
  "bab-3": "joseDanKittyMenendez",
  "bab-4": "joseDanKittyMenendez",
  "vonis": "joseDanKittyMenendez",
  "sesudahnya": "joseDanKittyMenendez"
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
