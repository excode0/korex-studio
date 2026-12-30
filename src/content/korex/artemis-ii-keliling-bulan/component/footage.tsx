import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kru-artemis-ii.jpg";
import photo2 from "../assets/photos/kapsul-orion.png";
import photo3 from "../assets/photos/orbit-bulan-dan-sisi-jauhnya.jpg";
import photo4 from "../assets/photos/sembilan-hari-misi.jpg";
import photo5 from "../assets/photos/peluncuran-sls-artemis-ii.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kruArtemisIi": {
    photo: { src: assetUrl(photo1), credit: "NASA (Josh Valcarcel)", license: "Public domain", position: "center 18%" },
    label: "TOKOH · KRU ARTEMIS II",
    note: "Empat astronaut penerbangan keliling Bulan sembilan hari pada April 2026.",
    ready: true,
  },
  "kapsulOrion": {
    photo: { src: assetUrl(photo2), credit: "NASA", license: "Public domain", position: "center 18%" },
    label: "TOKOH · KAPSUL ORION",
    note: "Kendaraan minibus yang membawa kru mengelilingi Bulan dan kembali.",
    ready: true,
  },
  "orbitBulanDanSisiJauhnya": {
    photo: { src: assetUrl(photo3), credit: "NASA", license: "Public domain", position: "center 50%" },
    label: "ARSIP · ORBIT BULAN DAN SISI JAUHNYA",
    note: "Lintasan misi yang membawa kru melewati sisi Bulan yang tak terlihat dari Bumi.",
    ready: true,
  },
  "sembilanHariMisi": {
    photo: { src: assetUrl(photo4), credit: "NASA", license: "Public domain", position: "center 50%" },
    label: "ARSIP · SEMBILAN HARI MISI",
    note: "Bumi terbit di balik permukaan Bulan — potret dari orbit Artemis II mengelilingi sisi jauh.",
    ready: true,
  },
  "peluncuranSlsArtemisIi": {
    photo: { src: assetUrl(photo5), credit: "NASA HQ PHOTO", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PELUNCURAN SLS ARTEMIS II",
    note: "Roket SLS mengangkat kapsul Orion berisi empat astronaut dalam misi keliling Bulan pertama berawak sejak Apollo.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kruArtemisIi",
  "bab-1": "peluncuranSlsArtemisIi",
  "bab-2": "orbitBulanDanSisiJauhnya",
  "bab-3": "kapsulOrion",
  "bab-4": "kruArtemisIi",
  "vonis": "sembilanHariMisi",
  "sesudahnya": "orbitBulanDanSisiJauhnya"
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
