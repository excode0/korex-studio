import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/emily-patterson.jpg";
import photo2 from "../assets/photos/winnipeg-dan-kota-kota-as.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "emilyPatterson": {
    photo: { src: assetUrl(photo1), credit: "Emily Ramos", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · EMILY PATTERSON",
    note: "Korban Winnipeg yang dakwaannya menjadi dasar vonis Kanada atas Nelson.",
    ready: true,
  },
  "winnipegDanKotaKotaAs": {
    photo: { src: assetUrl(photo2), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · WINNIPEG DAN KOTA-KOTA AS",
    note: "Rute kejahatan Nelson melintasi Amerika Serikat dan Kanada pada 1926–27.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "emilyPatterson",
  "bab-1": "winnipegDanKotaKotaAs",
  "bab-2": "emilyPatterson",
  "bab-3": "winnipegDanKotaKotaAs",
  "bab-4": "emilyPatterson",
  "vonis": "emilyPatterson",
  "sesudahnya": "winnipegDanKotaKotaAs"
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
