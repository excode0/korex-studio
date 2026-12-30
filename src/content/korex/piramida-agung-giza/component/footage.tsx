import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/piramida-agung-khufu.jpg";
import photo2 from "../assets/photos/firaun-khufu.jpg";
import photo3 from "../assets/photos/dataran-giza-mesir.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "piramidaAgungKhufu": {
    photo: { src: assetUrl(photo1), credit: "Douwe C. van der Zee", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · PIRAMIDA AGUNG KHUFU",
    note: "Piramida terbesar Giza dan bangunan tertinggi dunia selama lebih dari 38 abad.",
    ready: true,
  },
  "firaunKhufu": {
    photo: { src: assetUrl(photo2), credit: "UserPpPp", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · FIRAUN KHUFU",
    note: "Penguasa Mesir Dinasti ke-4 yang memerintahkan pembangunan piramida agung.",
    ready: true,
  },
  "dataranGizaMesir": {
    photo: { src: assetUrl(photo3), credit: "KennyOMG", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · DATARAN GIZA, MESIR",
    note: "Kompleks piramida di tepi Sungai Nil dekat Kairo modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "piramidaAgungKhufu",
  "bab-1": "piramidaAgungKhufu",
  "bab-2": "firaunKhufu",
  "bab-3": "dataranGizaMesir",
  "bab-4": "piramidaAgungKhufu",
  "vonis": "piramidaAgungKhufu",
  "sesudahnya": "dataranGizaMesir"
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
