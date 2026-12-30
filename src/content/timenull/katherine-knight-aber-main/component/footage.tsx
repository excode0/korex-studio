import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/katherine-mary-knight.webp";
import photo2 from "../assets/photos/john-price.jpg";
import photo3 from "../assets/photos/abermain-new-south-wales.jpg";
import photo4 from "../assets/photos/vonis-natural-life-2001.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "katherineMaryKnight": {
    photo: { src: assetUrl(photo1), credit: "www.historydefined.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATHERINE MARY KNIGHT",
    note: "Terpidana seumur hidup tanpa pembebasan Australia atas pembunuhan pasangannya John Price pada 2000.",
    ready: true,
  },
  "johnPrice": {
    photo: { src: assetUrl(photo2), credit: "jumpstreet.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JOHN PRICE",
    note: "Pasangan Knight korban pembunuhan Abermain pada Februari 2000 yang menjadi dakwaan vonis seumur hidupnya.",
    ready: true,
  },
  "abermainNewSouthWales": {
    photo: { src: assetUrl(photo3), credit: "www.airbnb.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ABERMAIN, NEW SOUTH WALES",
    note: "Kota kecil tempat Knight membunuh pasangannya John Price di rumah mereka pada Februari 2000.",
    ready: true,
  },
  "vonisNaturalLife2001": {
    photo: { src: assetUrl(photo4), credit: "razs-midnight-macabre.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS NATURAL LIFE 2001",
    note: "Putusan pengadilan NSW atas pembunuhan Price oleh Knight dengan seumur hidup tanpa pembebasan bersyarat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "katherineMaryKnight",
  "bab-1": "johnPrice",
  "bab-2": "abermainNewSouthWales",
  "bab-3": "vonisNaturalLife2001",
  "bab-4": "katherineMaryKnight",
  "vonis": "johnPrice",
  "sesudahnya": "abermainNewSouthWales"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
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
