import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bay-penyimpanan-laptop.png";
import photo2 from "../assets/photos/sel-nand-flash.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bayPenyimpananLaptop": {
    photo: { src: assetUrl(photo1), credit: "User5515", license: "CC0", position: "center 50%" },
    label: "ARSIP · BAY PENYIMPANAN LAPTOP",
    note: "Tempat SSD atau HDD terpasang di perangkatmu.",
    ready: true,
  },
  "selNandFlash": {
    photo: { src: assetUrl(photo2), credit: "Wikimedia Commons", license: "CC BY-SA 2.0 at", position: "center 50%" },
    label: "ARSIP · SEL NAND FLASH",
    note: "Unit penyimpan elektronik SSD yang menahan muatan listrik sebagai data.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bayPenyimpananLaptop",
  "bab-1": "bayPenyimpananLaptop",
  "bab-2": "selNandFlash",
  "bab-3": "selNandFlash",
  "bab-4": "bayPenyimpananLaptop",
  "vonis": "bayPenyimpananLaptop",
  "sesudahnya": "bayPenyimpananLaptop"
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
