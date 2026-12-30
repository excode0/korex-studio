import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/o-j-simpson.jpg";
import photo2 from "../assets/photos/brentwood-los-angeles.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "oJSimpson": {
    photo: { src: assetUrl(photo1), credit: "Gerald Johnson", license: "Public domain", position: "center 18%" },
    label: "TOKOH · O.J. SIMPSON",
    note: "Bintang NFL yang dibebaskan pidana 1995 lalu dinyatakan bertanggung jawab perdata 1997.",
    ready: true,
  },
  "brentwoodLosAngeles": {
    photo: { src: assetUrl(photo2), credit: "Jengod", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · BRENTWOOD, LOS ANGELES",
    note: "Lingkungan tempat Nicole Brown Simpson dan Ronald Goldman ditemukan tewas pada 1994.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "oJSimpson",
  "bab-1": "brentwoodLosAngeles",
  "bab-2": "oJSimpson",
  "bab-3": "brentwoodLosAngeles",
  "bab-4": "oJSimpson",
  "vonis": "oJSimpson",
  "sesudahnya": "oJSimpson"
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
