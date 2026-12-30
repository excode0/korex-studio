import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mark-lundy.jpg";
import photo2 from "../assets/photos/christine-dan-amber-lundy.jpg";
import photo3 from "../assets/photos/palmerston-north-selandia-baru.jpg";
import photo4 from "../assets/photos/vonis-ulang-2013.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "markLundy": {
    photo: { src: assetUrl(photo1), credit: "www.newstalkzb.co.nz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MARK LUNDY",
    note: "Terpidana vonis ulang Selandia Baru atas pembunuhan istri dan putrinya pada 2000.",
    ready: true,
  },
  "christineDanAmberLundy": {
    photo: { src: assetUrl(photo2), credit: "www.newstalkzb.co.nz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHRISTINE DAN AMBER LUNDY",
    note: "Istri dan putri tujuh tahun Lundy korban pembunuhan Palmerston North pada Agustus 2000.",
    ready: true,
  },
  "palmerstonNorthSelandiaBaru": {
    photo: { src: assetUrl(photo3), credit: "blog.studywithnewzealand.govt.nz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PALMERSTON NORTH, SELANDIA BARU",
    note: "Kota tempat istri dan putri Lundy ditemukan tewas di rumah keluarga pada Agustus 2000.",
    ready: true,
  },
  "vonisUlang2013": {
    photo: { src: assetUrl(photo4), credit: "www.inkl.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS ULANG 2013",
    note: "Putusan persidangan ulang Selandia Baru yang memvonis Lundy atas kedua pembunuhan itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "markLundy",
  "bab-1": "christineDanAmberLundy",
  "bab-2": "palmerstonNorthSelandiaBaru",
  "bab-3": "vonisUlang2013",
  "bab-4": "markLundy",
  "vonis": "christineDanAmberLundy",
  "sesudahnya": "palmerstonNorthSelandiaBaru"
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
