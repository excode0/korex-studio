import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/arthur-leigh-allen.jpg";
import photo3 from "../assets/photos/washington-street-san-francisco.jpg";
import photo5 from "../assets/photos/sandi-13-32-belum-terpecahkan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "arthurLeighAllen": {
    photo: { src: assetUrl(photo1), credit: "State of California", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ARTHUR LEIGH ALLEN",
    note: "Subjek utama penyelidikan; wafat 1992 tanpa dakwaan.",
    ready: true,
  },
  "washingtonStreetSanFrancisco": {
    photo: { src: assetUrl(photo3), credit: "Pavel Špindler", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · WASHINGTON STREET, SAN FRANCISCO",
    note: "TKP Paul Stine, 11 Oktober 1969 — terakhir terkonfirmasi.",
    ready: true,
  },
  "sandi1332BelumTerpecahkan": {
    photo: { src: assetUrl(photo5), credit: "San Francisco Police Department", license: "Public domain", position: "center 50%" },
    label: "ARSIP · SANDI 13 & 32 (BELUM TERPECAHKAN)",
    note: "Masih belum terpecahkan menurut FBI hingga kini.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "arthurLeighAllen",
  "bab-1": "arthurLeighAllen",
  "bab-2": "washingtonStreetSanFrancisco",
  "bab-3": "arthurLeighAllen",
  "bab-4": "sandi1332BelumTerpecahkan",
  "bab-5": "arthurLeighAllen",
  "bab-6": "arthurLeighAllen",
  "vonis": "washingtonStreetSanFrancisco",
  "sesudahnya": "arthurLeighAllen"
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
