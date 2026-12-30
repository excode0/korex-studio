import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/herbert-baumeister.jpg";
import photo2 from "../assets/photos/fox-hollow-farm.jpg";
import photo3 from "../assets/photos/westfield-dan-indianapolis-indiana.jpg";
import photo4 from "../assets/photos/penemuan-fox-hollow-1996.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "herbertBaumeister": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HERBERT BAUMEISTER",
    note: "Pengusaha Indianapolis pembunuh sembilan pria Fox Hollow yang bunuh diri di Kanada pada 1996 sebelum ditangkap.",
    ready: true,
  },
  "foxHollowFarm": {
    photo: { src: assetUrl(photo2), credit: "techstorm.tv", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FOX HOLLOW FARM",
    note: "Peternakan Westfield Indiana tempat jasad sembilan korban Baumeister ditemukan polisi pada Juni 1996.",
    ready: true,
  },
  "westfieldDanIndianapolisIndiana": {
    photo: { src: assetUrl(photo3), credit: "familypedia.fandom.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WESTFIELD DAN INDIANAPOLIS, INDIANA",
    note: "Dua kota tempat Baumeister memikat korban-korbannya dari bar Indianapolis dan membunuh mereka di peternakan Fox Hollow-nya.",
    ready: true,
  },
  "penemuanFoxHollow1996": {
    photo: { src: assetUrl(photo4), credit: "bitterendingspod.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENEMUAN FOX HOLLOW 1996",
    note: "Penggeledahan polisi atas Fox Hollow Farm yang menemukan sisa-sisa jasad sembilan pria korban Baumeister.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "herbertBaumeister",
  "bab-1": "foxHollowFarm",
  "bab-2": "westfieldDanIndianapolisIndiana",
  "bab-3": "penemuanFoxHollow1996",
  "bab-4": "herbertBaumeister",
  "vonis": "foxHollowFarm",
  "sesudahnya": "westfieldDanIndianapolisIndiana"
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
