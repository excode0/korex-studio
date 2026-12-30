import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/samudra-global-dingin-hangat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "samudraGlobalDinginHangat": {
    photo: { src: assetUrl(photo1), credit: "River.discharge", license: "CC0", position: "center 50%" },
    label: "ARSIP · SAMUDRA GLOBAL DINGIN HANGAT",
    note: "Perairan dunia tempat populasi-populasi orca berbudaya khasnya hidup berburu dengan teknik masing-masing kawanannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "samudraGlobalDinginHangat",
  "bab-1": "samudraGlobalDinginHangat",
  "bab-2": "samudraGlobalDinginHangat",
  "bab-3": "samudraGlobalDinginHangat",
  "bab-4": "samudraGlobalDinginHangat",
  "vonis": "samudraGlobalDinginHangat",
  "sesudahnya": "samudraGlobalDinginHangat"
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
