import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/william-lee-suff.jpg";
import photo2 from "../assets/photos/korban-jalan-bebas.jpg";
import photo3 from "../assets/photos/california-selatan.jpg";
import photo4 from "../assets/photos/vonis-dua-belas-pembunuhan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "williamLeeSuff": {
    photo: { src: assetUrl(photo1), credit: "www.distractify.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · WILLIAM LEE SUFF",
    note: "Terpidana mati California atas dua belas pembunuhan pekerja seks yang tetap di death row.",
    ready: true,
  },
  "korbanJalanBebas": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN JALAN BEBAS",
    note: "Dua belas perempuan korban Suff yang jasadnya ditemukan di sepanjang jalan bebas California 1989–91.",
    ready: true,
  },
  "californiaSelatan": {
    photo: { src: assetUrl(photo3), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · CALIFORNIA SELATAN",
    note: "Wilayah jalan bebas tempat Suff membuang jasad korbannya antara 1989 dan 1991 di California.",
    ready: true,
  },
  "vonisDuaBelasPembunuhan": {
    photo: { src: assetUrl(photo4), credit: "ifunny.co", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS DUA BELAS PEMBUNUHAN",
    note: "Putusan pengadilan California 1995 atas dua belas dakwaan Suff dengan hukuman mati.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "williamLeeSuff",
  "bab-1": "korbanJalanBebas",
  "bab-2": "californiaSelatan",
  "bab-3": "vonisDuaBelasPembunuhan",
  "bab-4": "williamLeeSuff",
  "vonis": "korbanJalanBebas",
  "sesudahnya": "californiaSelatan"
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
