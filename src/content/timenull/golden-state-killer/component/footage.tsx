import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/joseph-james-deangelo-jr.jpg";
import photo2 from "../assets/photos/13-korban-tewas.jpg";
import photo3 from "../assets/photos/silsilah-dna-gedmatch.png";
import photo4 from "../assets/photos/dna-tkp-lama.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "josephJamesDeangeloJr": {
    photo: { src: assetUrl(photo1), credit: "Sacramento Sheriff", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JOSEPH JAMES DEANGELO JR.",
    note: "‘Golden State Killer’; mengaku bersalah 2020, seumur hidup tanpa parole.",
    ready: true,
  },
  "13KorbanTewas": {
    photo: { src: assetUrl(photo2), credit: "Sacramento Sheriff", license: "Public domain", position: "center 18%" },
    label: "TOKOH · 13 KORBAN TEWAS",
    note: "Termasuk Brian & Katie Maggiore dan pasangan bentrokan Goleta.",
    ready: true,
  },
  "silsilahDnaGedmatch": {
    photo: { src: assetUrl(photo3), credit: "Sacramento Sheriff", license: "Public domain", position: "center 50%" },
    label: "ARSIP · SILSILAH DNA GEDMATCH",
    note: "Cocokan kerabat jauh yang membuka identitas DeAngelo (2018).",
    ready: true,
  },
  "dnaTkpLama": {
    photo: { src: assetUrl(photo4), credit: "Sacramento Sheriff", license: "Public domain", position: "center 50%" },
    label: "ARSIP · DNA TKP LAMA",
    note: "Profil genetik dari bukti 1970–80-an yang diawetkan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "josephJamesDeangeloJr",
  "bab-1": "13KorbanTewas",
  "bab-2": "silsilahDnaGedmatch",
  "bab-3": "dnaTkpLama",
  "bab-4": "josephJamesDeangeloJr",
  "bab-5": "13KorbanTewas",
  "vonis": "silsilahDnaGedmatch",
  "sesudahnya": "dnaTkpLama"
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
