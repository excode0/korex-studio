import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/superkoloni.jpg";
import photo2 from "../assets/photos/pantai-mediterania-eropa-selatan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "superkoloni": {
    photo: { src: assetUrl(photo1), credit: "Penarc", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · SUPERKOLONI",
    note: "Jaringan koloni yang bekerja sama sebagai satu kesatuan genetik.",
    ready: true,
  },
  "pantaiMediteraniaEropaSelatan": {
    photo: { src: assetUrl(photo2), credit: "of the modification : Eric Gaba ( Sting )", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PANTAI MEDITERANIA EROPA SELATAN",
    note: "Koridor tempat superkoloni semut Argentina membentang ribuan kilometer.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "superkoloni",
  "bab-1": "pantaiMediteraniaEropaSelatan",
  "bab-2": "superkoloni",
  "bab-3": "pantaiMediteraniaEropaSelatan",
  "bab-4": "superkoloni",
  "vonis": "pantaiMediteraniaEropaSelatan",
  "sesudahnya": "superkoloni"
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
