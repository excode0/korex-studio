import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/angelo-buono-jr.jpg";
import photo2 from "../assets/photos/kenneth-bianchi.jpg";
import photo3 from "../assets/photos/los-angeles-california.jpg";
import photo4 from "../assets/photos/kesaksian-imunisasi-bianchi.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "angeloBuonoJr": {
    photo: { src: assetUrl(photo1), credit: "Californian law enforcement", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ANGELO BUONO JR.",
    note: "Terpidana seumur hidup Hillside Strangler, wafat di penjara pada 2002.",
    ready: true,
  },
  "kennethBianchi": {
    photo: { src: assetUrl(photo2), credit: "Los Angeles Sheriff's Department", license: "Public domain", position: "center 18%" },
    label: "TOKOH · KENNETH BIANCHI",
    note: "Sepupu Buono yang menjadi saksi imunisasi lalu divonis seumur hidup di Washington.",
    ready: true,
  },
  "losAngelesCalifornia": {
    photo: { src: assetUrl(photo3), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · LOS ANGELES, CALIFORNIA",
    note: "Kawasan Glendale dan sekitarnya tempat korban ditemukan pada 1977–78.",
    ready: true,
  },
  "kesaksianImunisasiBianchi": {
    photo: { src: assetUrl(photo4), credit: "LAPD crime scene officer. November 29, 1977.", license: "Public domain", position: "center 50%" },
    label: "ARSIP · KESAKSIAN IMUNISASI BIANCHI",
    note: "Perjanjian imunisasi yang membuat Bianchi bersaksi melawan Buono di pengadilan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "angeloBuonoJr",
  "bab-1": "losAngelesCalifornia",
  "bab-2": "kennethBianchi",
  "bab-3": "kesaksianImunisasiBianchi",
  "bab-4": "angeloBuonoJr",
  "vonis": "kennethBianchi",
  "sesudahnya": "kesaksianImunisasiBianchi"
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
