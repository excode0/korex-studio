import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/anders-behring-breivik.jpg";
import photo2 from "../assets/photos/oslo-dan-ut-ya-norwegia.jpg";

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
    note: "Teroris Norwegia terpidana 77 pembunuhan Oslo-Utøya 2011 yang menjalani detensi pencegahan sejak 2012.",
    ready: true,
  },
  "osloDanUtYaNorwegia": {
    photo: { src: assetUrl(photo2), credit: "Geir Hval (www.MacWhale.eu)", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · OSLO DAN UTØYA, NORWEGIA",
    note: "Ibu kota dan pulau kamp pemuda tempat Breivik melancarkan dua serangan terburuk Norwegia modern pada Juli 2011.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "andersBehringBreivik",
  "bab-1": "osloDanUtYaNorwegia",
  "bab-2": "osloDanUtYaNorwegia",
  "bab-3": "osloDanUtYaNorwegia",
  "bab-4": "andersBehringBreivik",
  "vonis": "andersBehringBreivik",
  "sesudahnya": "osloDanUtYaNorwegia"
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
