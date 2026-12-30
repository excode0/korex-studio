import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/levi-bellfield.jpg";
import photo2 from "../assets/photos/milly-dowler.jpg";
import photo3 from "../assets/photos/london-selatan-inggris.jpg";
import photo4 from "../assets/photos/vonis-2011.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "leviBellfield": {
    photo: { src: assetUrl(photo1), credit: "www.bbc.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEVI BELLFIELD",
    note: "Terpidana tiga pembunuhan London selatan yang menjalani seumur hidup tarif penuh.",
    ready: true,
  },
  "millyDowler": {
    photo: { src: assetUrl(photo2), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MILLY DOWLER",
    note: "Remaja 13 tahun yang diculik dan dibunuh Bellfield pada 2002 di Walton-on-Thames.",
    ready: true,
  },
  "londonSelatanInggris": {
    photo: { src: assetUrl(photo3), credit: "www.nationalgeographic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LONDON SELATAN, INGGRIS",
    note: "Wilayah tempat Bellfield membunuh korbannya antara 2002 dan 2004.",
    ready: true,
  },
  "vonis2011": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 2011",
    note: "Putusan pengadilan Inggris atas tiga dakwaan pembunuhan Bellfield termasuk Milly Dowler.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "leviBellfield",
  "bab-1": "millyDowler",
  "bab-2": "londonSelatanInggris",
  "bab-3": "vonis2011",
  "bab-4": "leviBellfield",
  "vonis": "millyDowler",
  "sesudahnya": "londonSelatanInggris"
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
