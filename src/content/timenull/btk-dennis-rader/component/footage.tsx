import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dennis-rader.jpg";
import photo2 from "../assets/photos/keluarga-otero-4-korban.png";
import photo3 from "../assets/photos/wichita-kansas.jpg";
import photo4 from "../assets/photos/disket-christ-lutheran-church.jpg";
import photo5 from "../assets/photos/surat-syarat-btk.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dennisRader": {
    photo: { src: assetUrl(photo1), credit: "Wichita Heights High School", license: "Public domain", position: "center 18%" },
    label: "TOKOH · DENNIS RADER",
    note: "‘BTK Killer’; divonis 175 tahun minimum pada 2005.",
    ready: true,
  },
  "keluargaOtero4Korban": {
    photo: { src: assetUrl(photo2), credit: "Wichita Heights High School", license: "Public domain", position: "center 18%" },
    label: "TOKOH · KELUARGA OTERO (4 KORBAN)",
    note: "Joseph, Julie, Joseph Jr. & Josie Otero — dibunuh 15 Jan 1974.",
    ready: true,
  },
  "wichitaKansas": {
    photo: { src: assetUrl(photo3), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · WICHITA, KANSAS",
    note: "Kota tempat Rader membunuh 10 korban & tinggal sebagai warga teladan.",
    ready: true,
  },
  "disketChristLutheranChurch": {
    photo: { src: assetUrl(photo4), credit: "Wichita Heights High School", license: "Public domain", position: "center 50%" },
    label: "ARSIP · DISKET ‘CHRIST LUTHERAN CHURCH’",
    note: "Disket (Feb 2005) yang metadatanya membocorkan identitas Rader.",
    ready: true,
  },
  "suratSyaratBtk": {
    photo: { src: assetUrl(photo5), credit: "Wichita Heights High School", license: "Public domain", position: "center 50%" },
    label: "ARSIP · SURAT-SYARAT BTK",
    note: "Komunikasi Rader dari 1974 hingga 2005 yang mengejar publisitas.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dennisRader",
  "bab-1": "keluargaOtero4Korban",
  "bab-2": "wichitaKansas",
  "bab-3": "disketChristLutheranChurch",
  "bab-4": "suratSyaratBtk",
  "bab-5": "dennisRader",
  "vonis": "keluargaOtero4Korban",
  "sesudahnya": "wichitaKansas"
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
