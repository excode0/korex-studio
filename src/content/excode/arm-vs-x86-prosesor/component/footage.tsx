import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/arm-risc.jpg";
import photo2 from "../assets/photos/instruksi-sederhana-vs-kompleks.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "armRisc": {
    photo: { src: assetUrl(photo1), credit: "Chris Whytehead", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · ARM (RISC)",
    note: "Arsitektur hemat daya dari Acorn 1985 yang mendominasi ponsel.",
    ready: true,
  },
  "instruksiSederhanaVsKompleks": {
    photo: { src: assetUrl(photo2), credit: "Konstantin Lanzet (with permission)", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · INSTRUKSI SEDERHANA VS KOMPLEKS",
    note: "Perbedaan filosofi set instruksi antara RISC dan CISC historis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "armRisc",
  "bab-1": "armRisc",
  "bab-2": "instruksiSederhanaVsKompleks",
  "bab-3": "armRisc",
  "bab-4": "instruksiSederhanaVsKompleks",
  "vonis": "armRisc",
  "sesudahnya": "armRisc"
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
