import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gunung-krakatau.jpg";
import photo2 from "../assets/photos/anak-krakatau.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "gunungKrakatau": {
    photo: { src: assetUrl(photo1), credit: "NASA", license: "Public domain", position: "center 18%" },
    label: "TOKOH · GUNUNG KRAKATAU",
    note: "Gunung berapi di Selat Sunda yang meletus dahsyat pada 1883 dan kehilangan sebagian besar tubuhnya.",
    ready: true,
  },
  "anakKrakatau": {
    photo: { src: assetUrl(photo2), credit: "Adhari Arief", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · ANAK KRAKATAU",
    note: "Gunung baru yang tumbuh di dalam kaldera lama dan mulai tampak di permukaan sekitar 1927–1930.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "gunungKrakatau",
  "bab-1": "gunungKrakatau",
  "bab-2": "gunungKrakatau",
  "bab-3": "gunungKrakatau",
  "bab-4": "anakKrakatau",
  "bab-5": "anakKrakatau",
  "vonis": "anakKrakatau",
  "sesudahnya": "anakKrakatau"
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
