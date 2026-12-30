import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lindsay-buziak.jpg";
import photo2 from "../assets/photos/rumah-penunjukan-saanich.jpg";
import photo3 from "../assets/photos/saanich-british-columbia.jpg";
import photo4 from "../assets/photos/penyelidikan-saanich-2008-kini.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lindsayBuziak": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LINDSAY BUZIAK",
    note: "Pengusaha real estat Vancouver berusia 24 tahun korban pembunuhan Saanich 2008 yang kasusnya belum terpecahkan tanpa dakwaan hingga kini.",
    ready: true,
  },
  "rumahPenunjukanSaanich": {
    photo: { src: assetUrl(photo2), credit: "citytowner.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RUMAH PENUNJUKAN SAANICH",
    note: "Rumah kosong Saanich tempat Buziak dibunuh pada 2 Februari 2008 sesudah janji menunjukkannya sore itu.",
    ready: true,
  },
  "saanichBritishColumbia": {
    photo: { src: assetUrl(photo3), credit: "www.cbc.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAANICH, BRITISH COLUMBIA",
    note: "Munisipalitas dekat Victoria tempat Buziak dibunuh di rumah penunjukan properti pada Februari 2008.",
    ready: true,
  },
  "penyelidikanSaanich2008Kini": {
    photo: { src: assetUrl(photo4), credit: "www.historicmysteries.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENYELIDIKAN SAANICH 2008–KINI",
    note: "Penyelidikan kepolisian Kanada atas pembunuhan Buziak yang belum menghasilkan dakwaan apa pun hingga hari ini.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lindsayBuziak",
  "bab-1": "rumahPenunjukanSaanich",
  "bab-2": "saanichBritishColumbia",
  "bab-3": "penyelidikanSaanich2008Kini",
  "bab-4": "lindsayBuziak",
  "vonis": "rumahPenunjukanSaanich",
  "sesudahnya": "saanichBritishColumbia"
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
