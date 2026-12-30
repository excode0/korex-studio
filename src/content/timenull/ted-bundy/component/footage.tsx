import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/theodore-bundy.jpg";
import photo2 from "../assets/photos/carol-daronch.jpg";
import photo3 from "../assets/photos/elizabeth-kloepfer.jpg";
import photo4 from "../assets/photos/gips-kruk-palsu.jpg";
import photo5 from "../assets/photos/kaki-tangan-bukti-gigitan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "theodoreBundy": {
    photo: { src: assetUrl(photo1), credit: "Unknown photographer", license: "Public domain", position: "center 18%" },
    label: "TOKOH · THEODORE BUNDY",
    note: "Pembunuh berantai lintas negara bagian; dieksekusi kursi listrik Florida.",
    ready: true,
  },
  "carolDaronch": {
    photo: { src: assetUrl(photo2), credit: "Unknown photographer", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CAROL DARONCH",
    note: "Lolos dari jebakan gips Bundy (Nov 1974) dan bersaksi di sidang Utah.",
    ready: true,
  },
  "elizabethKloepfer": {
    photo: { src: assetUrl(photo3), credit: "Unknown photographer", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ELIZABETH KLOEPFER",
    note: "Kekasih Bundy yang berulang kali melaporkan kecurigaan ke polisi.",
    ready: true,
  },
  "gipsKrukPalsu": {
    photo: { src: assetUrl(photo4), credit: "Unknown photographer", license: "Public domain", position: "center 50%" },
    label: "ARSIP · GIPS & KRUK PALSU",
    note: "Modus ‘tolong saya cedera’ yang dipakai di parkir dan kampus.",
    ready: true,
  },
  "kakiTanganBuktiGigitan": {
    photo: { src: assetUrl(photo5), credit: "Unknown photographer", license: "Public domain", position: "center 50%" },
    label: "ARSIP · KAKI TANGAN BUKTI GIGITAN",
    note: "Bukti odontologi yang memberatkan di sidang Chi Omega.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "theodoreBundy",
  "bab-1": "carolDaronch",
  "bab-2": "elizabethKloepfer",
  "bab-3": "gipsKrukPalsu",
  "bab-4": "kakiTanganBuktiGigitan",
  "bab-5": "theodoreBundy",
  "bab-6": "carolDaronch",
  "vonis": "elizabethKloepfer",
  "sesudahnya": "gipsKrukPalsu"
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
