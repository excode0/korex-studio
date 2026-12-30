import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/wayne-bertram-williams.jpg";
import photo2 from "../assets/photos/jimmy-ray-payne.jpg";
import photo3 from "../assets/photos/atlanta-georgia.jpg";
import photo4 from "../assets/photos/von-is-dua-pembunuhan-1982.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "wayneBertramWilliams": {
    photo: { src: assetUrl(photo1), credit: "www.oxygen.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · WAYNE BERTRAM WILLIAMS",
    note: "Terpidana dua seumur hidup Atlanta atas pembunuhan Jimmy Payne dan Nathaniel Cater yang tetap dipenjara hingga kini.",
    ready: true,
  },
  "jimmyRayPayne": {
    photo: { src: assetUrl(photo2), credit: "www.discoverwalks.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JIMMY RAY PAYNE",
    note: "Korban pembunuhan dewasa muda Atlanta yang menjadi salah satu dari dua dakwaan vonis resmi Williams pada 1981.",
    ready: true,
  },
  "atlantaGeorgia": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ATLANTA, GEORGIA",
    note: "Kota tempat rangkaian kematian anak dan pemuda 1979 hingga 1981 terjadi yang dua di antaranya divoniskan atas Williams secara resmi.",
    ready: true,
  },
  "vonIsDuaPembunuhan1982": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VON IS DUA PEMBUNUHAN 1982",
    note: "Putusan pengadilan Georgia atas pembunuhan Payne dan Cater oleh Williams dengan dua seumur hidup berturut.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "wayneBertramWilliams",
  "bab-1": "jimmyRayPayne",
  "bab-2": "atlantaGeorgia",
  "bab-3": "vonIsDuaPembunuhan1982",
  "bab-4": "wayneBertramWilliams",
  "vonis": "jimmyRayPayne",
  "sesudahnya": "atlantaGeorgia"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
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
