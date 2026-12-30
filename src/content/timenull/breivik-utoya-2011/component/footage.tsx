import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/anders-behring-breivik.jpg";
import photo3 from "../assets/photos/kompleks-pemerintah-oslo.jpg";
import photo4 from "../assets/photos/manifesto-1-500-halaman.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "andersBehringBreivik": {
    photo: { src: assetUrl(photo1), credit: "Anders Behring Breivik", license: "Attribution", position: "center 18%" },
    label: "TOKOH · ANDERS BEHRING BREIVIK",
    note: "Divonis 2012; penahanan dapat diperpanjang seumur hidup.",
    ready: true,
  },
  "kompleksPemerintahOslo": {
    photo: { src: assetUrl(photo3), credit: "Orjanarvola", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · KOMPLEKS PEMERINTAH OSLO",
    note: "Lokasi bom mobil yang menewaskan 8 orang.",
    ready: true,
  },
  "manifesto1500Halaman": {
    photo: { src: assetUrl(photo4), credit: "User:N.Andersen", license: "CC0", position: "center 50%" },
    label: "ARSIP · MANIFESTO 1.500 HALAMAN",
    note: "Tulisan ideologis Breivik yang disebar sebelum serangan (dilarang disebar di Norwegia).",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "andersBehringBreivik",
  "bab-1": "andersBehringBreivik",
  "bab-2": "kompleksPemerintahOslo",
  "bab-3": "manifesto1500Halaman",
  "bab-4": "andersBehringBreivik",
  "bab-5": "andersBehringBreivik",
  "vonis": "kompleksPemerintahOslo",
  "sesudahnya": "manifesto1500Halaman"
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
