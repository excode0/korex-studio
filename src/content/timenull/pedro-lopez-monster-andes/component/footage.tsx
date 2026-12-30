import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/andes-ekuador-kolombia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "andesEkuadorKolombia": {
    photo: { src: assetUrl(photo1), credit: "Diego Delso", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · ANDES EKUADOR–KOLOMBIA",
    note: "Rentang wilayah Andes tempat López mengaku beroperasi pada 1978–1980.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "andesEkuadorKolombia",
  "bab-1": "andesEkuadorKolombia",
  "bab-2": "andesEkuadorKolombia",
  "bab-3": "andesEkuadorKolombia",
  "bab-4": "andesEkuadorKolombia",
  "vonis": "andesEkuadorKolombia",
  "sesudahnya": "andesEkuadorKolombia"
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
