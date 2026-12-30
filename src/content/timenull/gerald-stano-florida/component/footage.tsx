import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gerald-eugene-stano.png";
import photo2 from "../assets/photos/florida-amerika-serikat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "geraldEugeneStano": {
    photo: { src: assetUrl(photo1), credit: "Daytona Beach Police Department", license: "Public domain", position: "center 18%" },
    label: "TOKOH · GERALD EUGENE STANO",
    note: "Pengaku 41 pembunuhan Florida terpidana mati tiga dakwaan yang dieksekusi pada 1998.",
    ready: true,
  },
  "floridaAmerikaSerikat": {
    photo: { src: assetUrl(photo2), credit: "H. Zell", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · FLORIDA, AMERIKA SERIKAT",
    note: "Negara bagian utama tempat Stano membunuh dan kemudian diadili atas tiga dakwaan pembunuhannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "geraldEugeneStano",
  "bab-1": "floridaAmerikaSerikat",
  "bab-2": "geraldEugeneStano",
  "bab-3": "floridaAmerikaSerikat",
  "bab-4": "geraldEugeneStano",
  "vonis": "geraldEugeneStano",
  "sesudahnya": "floridaAmerikaSerikat"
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
