import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo2 from "../assets/photos/aaron-kosminski.jpg";
import photo3 from "../assets/photos/whitechapel-london-timur.png";
import photo4 from "../assets/photos/mitchell-street-berner-street.jpg";
import photo5 from "../assets/photos/surat-dear-boss-1888.jpg";
import photo6 from "../assets/photos/daftar-kanonis-polisi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "aaronKosminski": {
    photo: { src: assetUrl(photo2), credit: "William Mecham", license: "Public domain", position: "center 18%" },
    label: "TOKOH · AARON KOSMINSKI",
    note: "Tukang cukur Polandia-Yahudi yang dicurigai polisi; tidak pernah didakwa.",
    ready: true,
  },
  "whitechapelLondonTimur": {
    photo: { src: assetUrl(photo3), credit: "TheFrog001", license: "CC0", position: "center 50%" },
    label: "ARSIP · WHITECHAPEL, LONDON TIMUR",
    note: "Distrik miskin tempat kelima korban kanonis dibunuh.",
    ready: true,
  },
  "mitchellStreetBernerStreet": {
    photo: { src: assetUrl(photo4), credit: "TheFrog001", license: "CC0", position: "center 50%" },
    label: "ARSIP · MITCHELL STREET & BERNER STREET",
    note: "Lokasi ganda Stride & Eddowes (30 Sep 1888).",
    ready: true,
  },
  "suratDearBoss1888": {
    photo: { src: assetUrl(photo5), credit: "Jack the Ripper", license: "Public domain", position: "center 50%" },
    label: "ARSIP · SURAT ‘DEAR BOSS’ 1888",
    note: "Surat yang menamai Jack the Ripper — diyakini pakar kini palsu.",
    ready: true,
  },
  "daftarKanonisPolisi": {
    photo: { src: assetUrl(photo6), credit: "R. Taylor (R. &amp; E. Taylor (Firm))", license: "Public domain", position: "center 50%" },
    label: "ARSIP · DAFTAR KANONIS POLISI",
    note: "Lima korban yang diakui otoritas masa itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "aaronKosminski",
  "bab-1": "aaronKosminski",
  "bab-2": "whitechapelLondonTimur",
  "bab-3": "mitchellStreetBernerStreet",
  "bab-4": "suratDearBoss1888",
  "bab-5": "daftarKanonisPolisi",
  "vonis": "aaronKosminski",
  "sesudahnya": "aaronKosminski"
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
