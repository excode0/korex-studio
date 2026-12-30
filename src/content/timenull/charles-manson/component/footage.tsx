import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/charles-manson.jpg";
import photo2 from "../assets/photos/sharon-tate.jpg";
import photo3 from "../assets/photos/10050-cielo-drive-los-angeles.jpg";
import photo4 from "../assets/photos/los-feliz-los-angeles.jpg";
import photo5 from "../assets/photos/tulisan-peace-helter-skelter.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "charlesManson": {
    photo: { src: assetUrl(photo1), credit: "California Department of Corrections and Rehabilitation", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CHARLES MANSON",
    note: "Pemimpin sekte ‘Keluarga’; tidak membunuh langsung menurut dakwaan.",
    ready: true,
  },
  "sharonTate": {
    photo: { src: assetUrl(photo2), credit: "Adam Cuerden", license: "Public domain", position: "center 18%" },
    label: "TOKOH · SHARON TATE",
    note: "Aktris hamil 8 bulan, korban malam 9 Agustus 1969.",
    ready: true,
  },
  "10050CieloDriveLosAngeles": {
    photo: { src: assetUrl(photo3), credit: "Los Angeles Police Department (LAPD)", license: "Public domain", position: "center 50%" },
    label: "ARSIP · 10050 CIELO DRIVE, LOS ANGELES",
    note: "Rumah Tate tempat lima korban tewas 9 Agustus 1969.",
    ready: true,
  },
  "losFelizLosAngeles": {
    photo: { src: assetUrl(photo4), credit: "MichaelJLocke", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LOS FELIZ, LOS ANGELES",
    note: "Rumah LaBianca, lokasi pembunuhan malam kedua.",
    ready: true,
  },
  "tulisanPeaceHelterSkelter": {
    photo: { src: assetUrl(photo5), credit: "California Department of Corrections and Rehabilitation", license: "Public domain", position: "center 50%" },
    label: "ARSIP · TULISAN ‘PEACE’ & ‘HELTER SKELTER’",
    note: "Coretan di dinding TKP yang menjadi inti teori jaksa.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "charlesManson",
  "bab-1": "sharonTate",
  "bab-2": "10050CieloDriveLosAngeles",
  "bab-3": "losFelizLosAngeles",
  "bab-4": "tulisanPeaceHelterSkelter",
  "bab-5": "charlesManson",
  "vonis": "sharonTate",
  "sesudahnya": "10050CieloDriveLosAngeles"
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
