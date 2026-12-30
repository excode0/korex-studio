import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/manuskrip-voynich.jpg";
import photo2 from "../assets/photos/new-haven-connecticut.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "manuskripVoynich": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · MANUSKRIP VOYNICH",
    note: "Buku abad ke-15 berisi aksara tak terpecahkan dan ilustrasi aneh.",
    ready: true,
  },
  "newHavenConnecticut": {
    photo: { src: assetUrl(photo2), credit: "ajay_suresh", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · NEW HAVEN, CONNECTICUT",
    note: "Lokasi Perpustakaan Beinecke tempat manuskrip disimpan terbuka untuk umum.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "manuskripVoynich",
  "bab-1": "manuskripVoynich",
  "bab-2": "manuskripVoynich",
  "bab-3": "manuskripVoynich",
  "bab-4": "newHavenConnecticut",
  "vonis": "manuskripVoynich",
  "sesudahnya": "newHavenConnecticut"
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
