import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/perubahan-kapasitansi-lokal.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "perubahanKapasitansiLokal": {
    photo: { src: assetUrl(photo1), credit: "Thomas Duesing from Austin, TX, USA ( tfduesing )", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · PERUBAHAN KAPASITANSI LOKAL",
    note: "Sinyal listrik yang berubah tepat di titik kulit menyentuh kaca.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "perubahanKapasitansiLokal",
  "bab-1": "perubahanKapasitansiLokal",
  "bab-2": "perubahanKapasitansiLokal",
  "bab-3": "perubahanKapasitansiLokal",
  "bab-4": "perubahanKapasitansiLokal",
  "vonis": "perubahanKapasitansiLokal",
  "sesudahnya": "perubahanKapasitansiLokal"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
