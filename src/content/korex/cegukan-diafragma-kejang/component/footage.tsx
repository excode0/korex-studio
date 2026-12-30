import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/diafragma.jpg";
import photo2 from "../assets/photos/glotis.jpg";
import photo3 from "../assets/photos/d.jpg";
import photo4 from "../assets/photos/j.jpg";
import photo5 from "../assets/photos/h.jpg";
import photo6 from "../assets/photos/batas-cegukan-persisten.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "diafragma": {
    photo: { src: assetUrl(photo1), credit: "wiki.mcmaster.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DIAFRAGMA",
    note: "Otot utama pernapasan yang kejangnya memicu rangkaian cegukan.",
    ready: true,
  },
  "glotis": {
    photo: { src: assetUrl(photo2), credit: "www.medscape.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GLOTIS",
    note: "Celah pita suara yang menutup tiba-tiba dan menciptakan bunyi hik.",
    ready: true,
  },
  "d": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · D",
    note: "a",
    ready: true,
  },
  "j": {
    photo: { src: assetUrl(photo4), credit: "www.science-sparks.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · J",
    note: "a",
    ready: true,
  },
  "h": {
    photo: { src: assetUrl(photo5), credit: "thelifesciencesmagazine.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · H",
    note: "i",
    ready: true,
  },
  "batasCegukanPersisten": {
    photo: { src: assetUrl(photo6), credit: "www.nutritionfact.in", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BATAS CEGUKAN PERSISTEN",
    note: "Ambang 48 jam yang membedakan episode umum dan yang memerlukan pemeriksaan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "diafragma",
  "bab-1": "glotis",
  "bab-2": "d",
  "bab-3": "j",
  "bab-4": "h",
  "vonis": "batasCegukanPersisten",
  "sesudahnya": "diafragma"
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
