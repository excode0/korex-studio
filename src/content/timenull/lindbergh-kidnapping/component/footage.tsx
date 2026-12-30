import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/charles-augustus-lindbergh-jr.jpg";
import photo2 from "../assets/photos/bruno-richard-hauptmann.jpg";
import photo3 from "../assets/photos/charles-lindbergh.jpg";
import photo4 from "../assets/photos/hopewell-new-jersey.jpg";
import photo6 from "../assets/photos/tangga-kayu-penculikan.jpg";
import photo7 from "../assets/photos/uang-tebusan-di-garasi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "charlesAugustusLindberghJr": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CHARLES AUGUSTUS LINDBERGH JR.",
    note: "Putra Charles & Anne Lindbergh yang diculik dari Hopewell.",
    ready: true,
  },
  "brunoRichardHauptmann": {
    photo: { src: assetUrl(photo2), credit: "Newspaper Enterprise Association", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BRUNO RICHARD HAUPTMANN",
    note: "Tukang kayu Jerman yang divonis menculik & membunuh bayi itu.",
    ready: true,
  },
  "charlesLindbergh": {
    photo: { src: assetUrl(photo3), credit: "Harris &amp; Ewing", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CHARLES LINDBERGH",
    note: "Penerbang trans-Atlantik pertama yang menjadi ayah korban kasus ini.",
    ready: true,
  },
  "hopewellNewJersey": {
    photo: { src: assetUrl(photo4), credit: "Eye of Bri", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · HOPEWELL, NEW JERSEY",
    note: "Rumah Lindbergh tempat bayi diculik dari kamar lantai dua.",
    ready: true,
  },
  "tanggaKayuPenculikan": {
    photo: { src: assetUrl(photo6), credit: "Unknown author Unknown author", license: "Public domain", position: "center 50%" },
    label: "ARSIP · TANGGA KAYU PENCULIKAN",
    note: "Tangga khusus yang ditinggalkan di jendela kamar bayi.",
    ready: true,
  },
  "uangTebusanDiGarasi": {
    photo: { src: assetUrl(photo7), credit: "Newspaper Enterprise Association", license: "Public domain", position: "center 50%" },
    label: "ARSIP · UANG TEBUSAN DI GARASI",
    note: "Sertifikat emas tebusan ditemukan di garasi Hauptmann.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "charlesAugustusLindberghJr",
  "bab-1": "brunoRichardHauptmann",
  "bab-2": "charlesLindbergh",
  "bab-3": "hopewellNewJersey",
  "bab-4": "charlesAugustusLindberghJr",
  "bab-5": "tanggaKayuPenculikan",
  "bab-6": "uangTebusanDiGarasi",
  "vonis": "charlesAugustusLindberghJr",
  "sesudahnya": "brunoRichardHauptmann"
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
