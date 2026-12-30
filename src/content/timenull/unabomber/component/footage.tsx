import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/theodore-kaczynski.webp";
import photo2 from "../assets/photos/david-kaczynski.jpg";
import photo3 from "../assets/photos/gilbert-murray.jpg";
import photo4 from "../assets/photos/kabin-montana-lincoln.jpg";
import photo5 from "../assets/photos/admax-florence-colorado.jpg";
import photo6 from "../assets/photos/kabin-berisi-bahan-bom.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "theodoreKaczynski": {
    photo: { src: assetUrl(photo1), credit: "Federal Bureau of Investigation", license: "Public domain", position: "center 18%" },
    label: "TOKOH · THEODORE KACZYNSKI",
    note: "‘Unabomber’; mengaku bersalah 1998, seumur hidup tanpa parole.",
    ready: true,
  },
  "davidKaczynski": {
    photo: { src: assetUrl(photo2), credit: "LightStamp from Nashville", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · DAVID KACZYNSKI",
    note: "Mengenali tulisan kakaknya dan melapor ke FBI pada 1996.",
    ready: true,
  },
  "gilbertMurray": {
    photo: { src: assetUrl(photo3), credit: "Federal Bureau of Investigation", license: "Public domain", position: "center 18%" },
    label: "TOKOH · GILBERT MURRAY",
    note: "Presiden asosiasi kayu yang dibunuh (1995) — bom terakhir Kaczynski.",
    ready: true,
  },
  "kabinMontanaLincoln": {
    photo: { src: assetUrl(photo4), credit: "Montanabw", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · KABIN MONTANA, LINCOLN",
    note: "Tempat Kaczynski ditangkap FBI 3 April 1996.",
    ready: true,
  },
  "admaxFlorenceColorado": {
    photo: { src: assetUrl(photo5), credit: "Federal Bureau of Prisons", license: "Public domain", position: "center 50%" },
    label: "ARSIP · ADMAX FLORENCE, COLORADO",
    note: "Penjara supermax tempat Kaczynski menjalani seumur hidup.",
    ready: true,
  },
  "kabinBerisiBahanBom": {
    photo: { src: assetUrl(photo6), credit: "Federal Bureau of Investigation", license: "Public domain", position: "center 50%" },
    label: "ARSIP · KABIN BERISI BAHAN BOM",
    note: "Bukti yang ditemukan FBI di kabin Montana saat penangkapan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "theodoreKaczynski",
  "bab-1": "davidKaczynski",
  "bab-2": "gilbertMurray",
  "bab-3": "kabinMontanaLincoln",
  "bab-4": "admaxFlorenceColorado",
  "bab-5": "kabinBerisiBahanBom",
  "bab-6": "theodoreKaczynski",
  "vonis": "davidKaczynski",
  "sesudahnya": "gilbertMurray"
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
