import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/fritz-honka.jpg";
import photo2 from "../assets/photos/hamburg-jerman-barat.jpg";
import photo3 from "../assets/photos/vonis-hamburg-1976.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "fritzHonka": {
    photo: { src: assetUrl(photo1), credit: "Udo Grimberg", license: "CC BY-SA 3.0 de", position: "center 18%" },
    label: "TOKOH · FRITZ HONKA",
    note: "Buruh pelabuhan Hamburg terpidana empat pembunuhan peminum Golden Glove yang ditahan seumur hidup rumah sakit jiwa.",
    ready: true,
  },
  "hamburgJermanBarat": {
    photo: { src: assetUrl(photo2), credit: "Dietmar Rabich", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · HAMBURG, JERMAN BARAT",
    note: "Kota pelabuhan tempat Honka membunuh empat korbannya dan menyembunyikan mereka di loteng apartemennya.",
    ready: true,
  },
  "vonisHamburg1976": {
    photo: { src: assetUrl(photo3), credit: "Histho", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · VONIS HAMBURG 1976",
    note: "Putusan pengadilan Hamburg atas empat pembunuhan Honka dengan penahanan seumur hidup rumah sakit jiwa.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "fritzHonka",
  "bab-1": "hamburgJermanBarat",
  "bab-2": "hamburgJermanBarat",
  "bab-3": "vonisHamburg1976",
  "bab-4": "fritzHonka",
  "vonis": "vonisHamburg1976",
  "sesudahnya": "hamburgJermanBarat"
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
