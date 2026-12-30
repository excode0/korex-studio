import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dzhokhar-tsarnaev.jpg";
import photo2 from "../assets/photos/martin-richard.jpg";
import photo3 from "../assets/photos/watertown-massachusetts.jpg";
import photo4 from "../assets/photos/bom-panci-presto.jpg";
import photo5 from "../assets/photos/video-penonton-jeff-bauman.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dzhokharTsarnaev": {
    photo: { src: assetUrl(photo1), credit: "Massachusetts Registry of Motor Vehicles (Official ID photo released during manhunt)", license: "Public domain", position: "center 18%" },
    label: "TOKOH · DZHOKHAR TSARNAEV",
    note: "Divonis mati 2015; MA memulihkan vonis 2022; di death row federal.",
    ready: true,
  },
  "martinRichard": {
    photo: { src: assetUrl(photo2), credit: "Aaron Tang", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · MARTIN RICHARD",
    note: "Anak 8 tahun yang tewas di garis finis — wajah tragedi ini.",
    ready: true,
  },
  "watertownMassachusetts": {
    photo: { src: assetUrl(photo3), credit: "IFCAR", license: "Public domain", position: "center 50%" },
    label: "ARSIP · WATERTOWN, MASSACHUSETTS",
    note: "Kota baku tembak & penangkapan Dzhokhar dalam perahu.",
    ready: true,
  },
  "bomPanciPresto": {
    photo: { src: assetUrl(photo4), credit: "Aaron Tang", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · BOM PANCI PRESTO",
    note: "Dua perangkat dari panci presto berisi pecahan logam menurut FBI.",
    ready: true,
  },
  "videoPenontonJeffBauman": {
    photo: { src: assetUrl(photo5), credit: "Aaron Tang", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · VIDEO PENONTON JEFF BAUMAN",
    note: "Identifikasi tersangka lewat kamera warga & polisi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dzhokharTsarnaev",
  "bab-1": "martinRichard",
  "bab-2": "watertownMassachusetts",
  "bab-3": "bomPanciPresto",
  "bab-4": "videoPenontonJeffBauman",
  "bab-5": "dzhokharTsarnaev",
  "vonis": "martinRichard",
  "sesudahnya": "watertownMassachusetts"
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
