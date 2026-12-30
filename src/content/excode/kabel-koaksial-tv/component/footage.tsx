import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/konduktor-pusat-koaksial.jpg";
import photo2 from "../assets/photos/perisai-jalin-koaksial.webp";
import photo3 from "../assets/photos/instalasi-tv-kabel-rumah.jpg";
import photo4 from "../assets/photos/impedansi-75-ohm-koaksial.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "konduktorPusatKoaksial": {
    photo: { src: assetUrl(photo1), credit: "vericable.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONDUKTOR PUSAT KOAKSIAL",
    note: "Kawat tembaga tengah kabel koaksial pembawa sinyal televisi yang dikelilingi dielektrik dan perisai jalinnnya.",
    ready: true,
  },
  "perisaiJalinKoaksial": {
    photo: { src: assetUrl(photo2), credit: "coaxialcable.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PERISAI JALIN KOAKSIAL",
    note: "Jalin logam sekeliling kabel yang berfungsi penghantar balik sekaligus perisai interferensi sinyal tengahnya dari luar.",
    ready: true,
  },
  "instalasiTvKabelRumah": {
    photo: { src: assetUrl(photo3), credit: "www.soleengineering.com.my", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INSTALASI TV KABEL RUMAH",
    note: "Jaringan kabel koaksial rumah yang membawa sinyal televisi bersih dari antena dan jaringan kabel luarnya setiap hari.",
    ready: true,
  },
  "impedansi75OhmKoaksial": {
    photo: { src: assetUrl(photo4), credit: "www.markertek.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · IMPEDANSI 75 OHM KOAKSIAL",
    note: "Standar tahanan karakteristik kabel koaksial televisi yang menyelaraskan sinyalnya tanpa pantulan mengganggu gambarnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "konduktorPusatKoaksial",
  "bab-1": "perisaiJalinKoaksial",
  "bab-2": "instalasiTvKabelRumah",
  "bab-3": "impedansi75OhmKoaksial",
  "bab-4": "konduktorPusatKoaksial",
  "vonis": "perisaiJalinKoaksial",
  "sesudahnya": "instalasiTvKabelRumah"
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
