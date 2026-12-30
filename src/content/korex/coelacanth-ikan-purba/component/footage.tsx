import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/latimeria-chalumnae.jpg";
import photo2 from "../assets/photos/latimeria-menadoensis.jpg";
import photo3 from "../assets/photos/fosil-coelacanth.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "latimeriaChalumnae": {
    photo: { src: assetUrl(photo1), credit: "This illustration was made by Citron You must credit this : Citron / CC-BY-SA-3.0", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · LATIMERIA CHALUMNAE",
    note: "Coelacanth Samudra Hindia barat yang ditemukan hidup pada 1938.",
    ready: true,
  },
  "latimeriaMenadoensis": {
    photo: { src: assetUrl(photo2), credit: "Wikimedia Commons", license: "CC BY-SA 2.5", position: "center 18%" },
    label: "TOKOH · LATIMERIA MENADOENSIS",
    note: "Coelacanth Indonesia yang ditemukan di Sulawesi pada 1997.",
    ready: true,
  },
  "fosilCoelacanth": {
    photo: { src: assetUrl(photo3), credit: "Bruce A.S. Henderson", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · FOSIL COELACANTH",
    note: "Catatan fosil purba yang membuat kemunculan hidupnya pada 1938 begitu mengejutkan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "latimeriaChalumnae",
  "bab-1": "fosilCoelacanth",
  "bab-2": "fosilCoelacanth",
  "bab-3": "latimeriaMenadoensis",
  "bab-4": "latimeriaMenadoensis",
  "vonis": "fosilCoelacanth",
  "sesudahnya": "latimeriaChalumnae"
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
