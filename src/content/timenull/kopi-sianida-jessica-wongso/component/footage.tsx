import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jessica-kumala-wongso.jpg";
import photo2 from "../assets/photos/rekaman-cctv-caf-olivier.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jessicaKumalaWongso": {
    photo: { src: assetUrl(photo1), credit: "AP Archive", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · JESSICA KUMALA WONGSO",
    note: "Sahabat Mirna yang menuang kopi. Membantah di pengadilan.",
    ready: true,
  },
  "rekamanCctvCafOlivier": {
    photo: { src: assetUrl(photo2), credit: "AP Archive", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · REKAMAN CCTV CAFÉ OLIVIER",
    note: "Menunjukkan Jessica menuang sesuatu ke cangkir sebelum disajikan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jessicaKumalaWongso",
  "bab-1": "rekamanCctvCafOlivier",
  "bab-2": "jessicaKumalaWongso",
  "bab-3": "rekamanCctvCafOlivier",
  "bab-4": "jessicaKumalaWongso",
  "bab-5": "rekamanCctvCafOlivier",
  "bab-6": "jessicaKumalaWongso",
  "vonis": "rekamanCctvCafOlivier",
  "sesudahnya": "jessicaKumalaWongso"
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
