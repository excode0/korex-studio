import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/randy-steven-kraft.png";
import photo2 from "../assets/photos/scoreboard-pribadi-kraft.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "randyStevenKraft": {
    photo: { src: assetUrl(photo1), credit: "Orange County Sheriff Office", license: "Public domain", position: "center 18%" },
    label: "TOKOH · RANDY STEVEN KRAFT",
    note: "Terpidana mati California atas 16 pembunuhan pria muda 1972–83.",
    ready: true,
  },
  "scoreboardPribadiKraft": {
    photo: { src: assetUrl(photo2), credit: "Claremont Men's College faculty members 1964.", license: "Public domain", position: "center 18%" },
    label: "TOKOH · SCOREBOARD PRIBADI KRAFT",
    note: "Daftar kode korban yang ditemukan polisi dan menjadi bukti pola pembunuhannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "randyStevenKraft",
  "bab-1": "scoreboardPribadiKraft",
  "bab-2": "scoreboardPribadiKraft",
  "bab-3": "scoreboardPribadiKraft",
  "bab-4": "randyStevenKraft",
  "vonis": "scoreboardPribadiKraft",
  "sesudahnya": "randyStevenKraft"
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
