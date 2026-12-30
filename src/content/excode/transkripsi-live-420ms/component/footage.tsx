import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/panggilan-telepon-dan-agen-suara.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "panggilanTeleponDanAgenSuara": {
    photo: { src: assetUrl(photo1), credit: "Texttospeechonline", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · PANGGILAN TELEPON DAN AGEN SUARA",
    note: "Lingkungan streaming tempat latensi 420 ms itu diuji bekerja.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "panggilanTeleponDanAgenSuara",
  "bab-1": "panggilanTeleponDanAgenSuara",
  "bab-2": "panggilanTeleponDanAgenSuara",
  "bab-3": "panggilanTeleponDanAgenSuara",
  "bab-4": "panggilanTeleponDanAgenSuara",
  "vonis": "panggilanTeleponDanAgenSuara",
  "sesudahnya": "panggilanTeleponDanAgenSuara"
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
