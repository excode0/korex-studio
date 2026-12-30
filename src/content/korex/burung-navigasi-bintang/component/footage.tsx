import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/indigo-bunting.jpg";
import photo2 from "../assets/photos/langit-malam-planetarium.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "indigoBunting": {
    photo: { src: assetUrl(photo1), credit: "Dan Pancamo", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · INDIGO BUNTING",
    note: "Burung migrasi Amerika Utara yang menjadi subjek klasik eksperimen kompas bintang planetarium.",
    ready: true,
  },
  "langitMalamPlanetarium": {
    photo: { src: assetUrl(photo2), credit: "Vlajko", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · LANGIT MALAM PLANETARIUM",
    note: "Kubah bintang buatan tempat peneliti menguji orientasi navigasi burung muda.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "indigoBunting",
  "bab-1": "langitMalamPlanetarium",
  "bab-2": "langitMalamPlanetarium",
  "bab-3": "indigoBunting",
  "bab-4": "langitMalamPlanetarium",
  "vonis": "langitMalamPlanetarium",
  "sesudahnya": "langitMalamPlanetarium"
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
