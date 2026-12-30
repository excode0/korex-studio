import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/porong-sidoarjo.jpg";
import photo2 from "../assets/photos/wilangan-nganjuk.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "porongSidoarjo": {
    photo: { src: assetUrl(photo1), credit: "Government of Sidoarjo", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PORONG, SIDOARJO",
    note: "Pabrik jam PT Catur Putra Surya tempat Marsinah bekerja & mogok.",
    ready: true,
  },
  "wilanganNganjuk": {
    photo: { src: assetUrl(photo2), credit: "Helmi Ansori", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · WILANGAN, NGANJUK",
    note: "Gubuk tempat jasad Marsinah ditemukan, 8 Mei 1993.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "porongSidoarjo",
  "bab-1": "wilanganNganjuk",
  "bab-2": "porongSidoarjo",
  "bab-3": "wilanganNganjuk",
  "bab-4": "porongSidoarjo",
  "bab-5": "wilanganNganjuk",
  "bab-6": "porongSidoarjo",
  "vonis": "wilanganNganjuk",
  "sesudahnya": "porongSidoarjo"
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
