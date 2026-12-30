import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/hidroksiapatit-kolagen.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "hidroksiapatitKolagen": {
    photo: { src: assetUrl(photo1), credit: "https://wellcomeimages.org/indexplus/obf_images/b3/24/aea0b12af6c09e6c500e389e5565.jpg Gallery: https://wellcomeimages.org/indexplus/image/L", license: "CC BY 4.0", position: "center 18%" },
    label: "TOKOH · HIDROKSIAPATIT + KOLAGEN",
    note: "Komposit mineral keras dan protein lentur pembentuk tulang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "hidroksiapatitKolagen",
  "bab-1": "hidroksiapatitKolagen",
  "bab-2": "hidroksiapatitKolagen",
  "bab-3": "hidroksiapatitKolagen",
  "bab-4": "hidroksiapatitKolagen",
  "vonis": "hidroksiapatitKolagen",
  "sesudahnya": "hidroksiapatitKolagen"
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
