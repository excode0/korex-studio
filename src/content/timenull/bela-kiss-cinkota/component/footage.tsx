import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/b-la-kiss.jpg";
import photo2 from "../assets/photos/cinkota-hongaria.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bLaKiss": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BÉLA KISS",
    note: "Tukang kaleng Cinkota pemilik properti berisi 23 jasad perempuan dalam tong yang melarikan diri dan nasibnya tak terkonfirmasi.",
    ready: true,
  },
  "cinkotaHongaria": {
    photo: { src: assetUrl(photo2), credit: "Rakás", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · CINKOTA, HONGARIA",
    note: "Desa dekat Budapest tempat polisi menemukan dua puluh tiga jasad perempuan dalam tong di properti Béla Kiss 1916.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bLaKiss",
  "bab-1": "cinkotaHongaria",
  "bab-2": "cinkotaHongaria",
  "bab-3": "cinkotaHongaria",
  "bab-4": "bLaKiss",
  "vonis": "cinkotaHongaria",
  "sesudahnya": "cinkotaHongaria"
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
