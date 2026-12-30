import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lyle-menendez.jpg";
import photo2 from "../assets/photos/erik-menendez.jpg";
import photo3 from "../assets/photos/beverly-hills-california.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lyleMenendez": {
    photo: { src: assetUrl(photo1), credit: "These pictures are mugshots taken by the Richard J. Donovan Correctional Facility in San Diego, California.", license: "Public domain", position: "center 18%" },
    label: "TOKOH · LYLE MENENDEZ",
    note: "Anak sulung; divonis seumur hidup 1996, resentenced 2025.",
    ready: true,
  },
  "erikMenendez": {
    photo: { src: assetUrl(photo2), credit: "These pictures are mugshots taken by the Richard J. Donovan Correctional Facility in San Diego, California.", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ERIK MENENDEZ",
    note: "Anak bungsu; divonis bersama Lyle, kini dalam proses parole.",
    ready: true,
  },
  "beverlyHillsCalifornia": {
    photo: { src: assetUrl(photo3), credit: "Tony Hisgett from Birmingham, UK", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · BEVERLY HILLS, CALIFORNIA",
    note: "Rumah keluarga Menendez — lokasi pembunuhan 20 Agu 1989.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lyleMenendez",
  "bab-1": "erikMenendez",
  "bab-2": "beverlyHillsCalifornia",
  "bab-3": "lyleMenendez",
  "bab-4": "lyleMenendez",
  "bab-5": "erikMenendez",
  "vonis": "beverlyHillsCalifornia",
  "sesudahnya": "lyleMenendez"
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
