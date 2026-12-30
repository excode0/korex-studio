import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/richard-kuklinski.jpg";
import photo2 from "../assets/photos/klaim-pembunuh-bayaran.jpg";
import photo3 from "../assets/photos/new-jersey-amerika-serikat.jpg";
import photo4 from "../assets/photos/vonis-lima-pembunuhan-1988.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "richardKuklinski": {
    photo: { src: assetUrl(photo1), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RICHARD KUKLINSKI",
    note: "Terpidana lima pembunuhan New Jersey pengaku bayaran ratusan yang wafat dipenjara pada 2006.",
    ready: true,
  },
  "klaimPembunuhBayaran": {
    photo: { src: assetUrl(photo2), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KLAIM PEMBUNUH BAYARAN",
    note: "Pengakuan Kuklinski sendiri tentang pembunuhan bayaran ratusan korban yang tidak pernah terVonis pengadilan mana pun.",
    ready: true,
  },
  "newJerseyAmerikaSerikat": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · NEW JERSEY, AMERIKA SERIKAT",
    note: "Negara bagian tempat Kuklinski membunuh lima korbannya yang divonisnya dan bekerja sebagai pembunuh bayaran klaimnya.",
    ready: true,
  },
  "vonisLimaPembunuhan1988": {
    photo: { src: assetUrl(photo4), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS LIMA PEMBUNUHAN 1988",
    note: "Putusan pengadilan New Jersey atas lima dakwaan Kuklinski dengan seumur hidup bertambah hukuman New York.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "richardKuklinski",
  "bab-1": "klaimPembunuhBayaran",
  "bab-2": "newJerseyAmerikaSerikat",
  "bab-3": "vonisLimaPembunuhan1988",
  "bab-4": "richardKuklinski",
  "vonis": "klaimPembunuhBayaran",
  "sesudahnya": "newJerseyAmerikaSerikat"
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
