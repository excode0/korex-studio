import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/semut-peluru-paraponera.jpg";
import photo2 from "../assets/photos/indeks-schmidt-nyeri-serangga.jpg";
import photo3 from "../assets/photos/hutan-amazon-amerika-selatan.webp";
import photo4 from "../assets/photos/indeks-nyeri-schmidt.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "semutPeluruParaponera": {
    photo: { src: assetUrl(photo1), credit: "commons.wikimedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEMUT PELURU PARAPONERA",
    note: "Semut Amazon tiga sentimeter pemilik sengatan ternyeri indeks Schmidt hingga sehari penuh nyerinya.",
    ready: true,
  },
  "indeksSchmidtNyeriSerangga": {
    photo: { src: assetUrl(photo2), credit: "untamedscience.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INDEKS SCHMIDT NYERI SERANGGA",
    note: "Skala rasa sakit sengatan serangga yang disusun Justin Schmidt berdasar pengalaman sengatan langsungnya.",
    ready: true,
  },
  "hutanAmazonAmerikaSelatan": {
    photo: { src: assetUrl(photo3), credit: "worldrainforests.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN AMAZON AMERIKA SELATAN",
    note: "Habitat pohon dan lantai hutan tempat semut peluru berburu serangga dengan sengatan legendarisnya.",
    ready: true,
  },
  "indeksNyeriSchmidt": {
    photo: { src: assetUrl(photo4), credit: "imgur.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INDEKS NYERI SCHMIDT",
    note: "Klasifikasi pengalaman sengatan serangga Justin Schmidt yang menempatkan semut peluru di puncak nyerinya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "semutPeluruParaponera",
  "bab-1": "indeksSchmidtNyeriSerangga",
  "bab-2": "hutanAmazonAmerikaSelatan",
  "bab-3": "indeksNyeriSchmidt",
  "bab-4": "semutPeluruParaponera",
  "vonis": "indeksSchmidtNyeriSerangga",
  "sesudahnya": "hutanAmazonAmerikaSelatan"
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
