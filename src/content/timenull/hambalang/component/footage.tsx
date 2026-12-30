import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/anas-urbaningrum.jpg";
import photo2 from "../assets/photos/angelina-sondakh.jpg";
import photo3 from "../assets/photos/m-nazaruddin.jpg";
import photo4 from "../assets/photos/aliran-suap-penganggaran.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "anasUrbaningrum": {
    photo: { src: assetUrl(photo1), credit: "Lauser46", license: "CC0", position: "center 18%" },
    label: "TOKOH · ANAS URBANINGRUM",
    note: "Ketua Umum Partai Demokrat; divonis menerima suap proyek.",
    ready: true,
  },
  "angelinaSondakh": {
    photo: { src: assetUrl(photo2), credit: "National Police of Republic of Indonesia", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ANGELINA SONDAKH",
    note: "Anggota DPR/bendahara partai; divonis suap penganggaran.",
    ready: true,
  },
  "mNazaruddin": {
    photo: { src: assetUrl(photo3), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · M NAZARUDDIN",
    note: "Bendahara Demokrat yang divonis dalam perkara berbeda.",
    ready: true,
  },
  "aliranSuapPenganggaran": {
    photo: { src: assetUrl(photo4), credit: "Lauser46", license: "CC0", position: "center 50%" },
    label: "ARSIP · ALIRAN SUAP PENGANGGARAN",
    note: "Dakwaan: fee proyek mengalir ke elite partai penguasa.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "anasUrbaningrum",
  "bab-1": "angelinaSondakh",
  "bab-2": "mNazaruddin",
  "bab-3": "aliranSuapPenganggaran",
  "bab-4": "anasUrbaningrum",
  "bab-5": "angelinaSondakh",
  "vonis": "mNazaruddin",
  "sesudahnya": "aliranSuapPenganggaran"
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
