import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/paus-sperma-tidur-vertikal.jpg";
import photo2 from "../assets/photos/tag-satelit-peneliti.jpg";
import photo3 from "../assets/photos/lepas-pantai-chile.jpg";
import photo4 from "../assets/photos/data-tag-satelit-2008.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pausSpermaTidurVertikal": {
    photo: { src: assetUrl(photo1), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PAUS SPERMA TIDUR VERTIKAL",
    note: "Paus sperma yang tertidur mengapung tegak vertikal berjam-jam tak bergerak di permukaan laut.",
    ready: true,
  },
  "tagSatelitPeneliti": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TAG SATELIT PENELITI",
    note: "Alat penandaan yang pada 2008 pertama kali merekam tidur vertikal paus sperma di lepas Chile.",
    ready: true,
  },
  "lepasPantaiChile": {
    photo: { src: assetUrl(photo3), credit: "www.dailymail.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LEPAS PANTAI CHILE",
    note: "Lautan tempat penandaan satelit pertama merekam paus sperma tidur tegak vertikal.",
    ready: true,
  },
  "dataTagSatelit2008": {
    photo: { src: assetUrl(photo4), credit: "Miscellaneous Items in High Demand, PPOC, Library of Congress", license: "Public domain", position: "center 50%" },
    label: "ARSIP · DATA TAG SATELIT 2008",
    note: "Rekaman penandaan bersatelit yang membuka pola tidur vertikal paus sperma ke sains.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pausSpermaTidurVertikal",
  "bab-1": "tagSatelitPeneliti",
  "bab-2": "lepasPantaiChile",
  "bab-3": "dataTagSatelit2008",
  "bab-4": "pausSpermaTidurVertikal",
  "vonis": "tagSatelitPeneliti",
  "sesudahnya": "lepasPantaiChile"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
