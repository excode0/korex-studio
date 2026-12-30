import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/suzana-herculano-houzel.jpg";
import photo2 from "../assets/photos/otak-manusia-dewasa.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "suzanaHerculanoHouzel": {
    photo: { src: assetUrl(photo1), credit: "CPFL Cultura", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · SUZANA HERCULANO-HOUZEL",
    note: "Neuroscientist yang memimpin penghitungan ulang neuron manusia 2009.",
    ready: true,
  },
  "otakManusiaDewasa": {
    photo: { src: assetUrl(photo2), credit: "Jensflorian", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · OTAK MANUSIA DEWASA",
    note: "Organ yang dihitung neuronnya dalam studi fraksionator isotropik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "suzanaHerculanoHouzel",
  "bab-1": "otakManusiaDewasa",
  "bab-2": "otakManusiaDewasa",
  "bab-3": "otakManusiaDewasa",
  "bab-4": "suzanaHerculanoHouzel",
  "vonis": "otakManusiaDewasa",
  "sesudahnya": "otakManusiaDewasa"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
