import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rak-parkir-sepeda-umum.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rakParkirSepedaUmum": {
    photo: { src: assetUrl(photo1), credit: "Eric Fischer", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · RAK PARKIR SEPEDA UMUM",
    note: "Tempat kunci U baja mengandalkan borgolnya mengunci rangka sepeda ke objek parkir publik setiap hari.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rakParkirSepedaUmum",
  "bab-1": "rakParkirSepedaUmum",
  "bab-2": "rakParkirSepedaUmum",
  "bab-3": "rakParkirSepedaUmum",
  "bab-4": "rakParkirSepedaUmum",
  "vonis": "rakParkirSepedaUmum",
  "sesudahnya": "rakParkirSepedaUmum"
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
