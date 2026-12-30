import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/joel-rifkin.jpg";
import photo2 from "../assets/photos/patroli-jalan-raya-1993.jpg";
import photo3 from "../assets/photos/new-york-dan-long-island.jpg";
import photo4 from "../assets/photos/pengakuan-bersalah-1994.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "joelRifkin": {
    photo: { src: assetUrl(photo1), credit: "thecinemaholic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JOEL RIFKIN",
    note: "Terpidana New York atas sembilan pembunuhan yang diakui bersalah pada 1994.",
    ready: true,
  },
  "patroliJalanRaya1993": {
    photo: { src: assetUrl(photo2), credit: "www.oxygen.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PATROLI JALAN RAYA 1993",
    note: "Pemeriksaan rutin yang menemukan jenazah di mobil Rifkin dan memicu penangkapannya.",
    ready: true,
  },
  "newYorkDanLongIsland": {
    photo: { src: assetUrl(photo3), credit: "www.jazznearyou.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · NEW YORK DAN LONG ISLAND",
    note: "Wilayah perburuan Rifkin atas korban-korbannya antara 1989 dan 1993.",
    ready: true,
  },
  "pengakuanBersalah1994": {
    photo: { src: assetUrl(photo4), credit: "www.foxnews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAKUAN BERSALAH 1994",
    note: "Pengakuan resmi Rifkin atas sembilan pembunuhan di pengadilan New York.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "joelRifkin",
  "bab-1": "patroliJalanRaya1993",
  "bab-2": "newYorkDanLongIsland",
  "bab-3": "pengakuanBersalah1994",
  "bab-4": "joelRifkin",
  "vonis": "patroliJalanRaya1993",
  "sesudahnya": "newYorkDanLongIsland"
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
