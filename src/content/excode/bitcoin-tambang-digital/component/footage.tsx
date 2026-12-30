import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/penambang-pow.jpg";
import photo2 from "../assets/photos/penyesuaian-kesulitan.webp";
import photo3 from "../assets/photos/jaringan-bitcoin-global.jpg";
import photo4 from "../assets/photos/hash-berawalan-nol.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "penambangPow": {
    photo: { src: assetUrl(photo1), credit: "www.lifestan.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENAMBANG POW",
    note: "Komputer yang berlomba menemukan hash blok yang memenuhi target kesulitan.",
    ready: true,
  },
  "penyesuaianKesulitan": {
    photo: { src: assetUrl(photo2), credit: "www.ccn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENYESUAIAN KESULITAN",
    note: "Mekanisme otomatis yang menjaga rata-rata blok sekitar sepuluh menit.",
    ready: true,
  },
  "jaringanBitcoinGlobal": {
    photo: { src: assetUrl(photo3), credit: "woolypooly.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JARINGAN BITCOIN GLOBAL",
    note: "Arena lomba hash yang tersebar di banyak pool penambangan.",
    ready: true,
  },
  "hashBerawalanNol": {
    photo: { src: assetUrl(photo4), credit: "miningbitcoinguide.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HASH BERAWALAN NOL",
    note: "Syarat keluaran hash yang dicari penambang dalam setiap percobaan nonce.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "penambangPow",
  "bab-1": "penyesuaianKesulitan",
  "bab-2": "jaringanBitcoinGlobal",
  "bab-3": "hashBerawalanNol",
  "bab-4": "penambangPow",
  "vonis": "penyesuaianKesulitan",
  "sesudahnya": "jaringanBitcoinGlobal"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
