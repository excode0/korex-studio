import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/impeler-pompa-sentrifugal.jpg";
import photo2 from "../assets/photos/rumah-volute-pompa.webp";
import photo3 from "../assets/photos/sumur-dan-tandon-rumah.jpg";
import photo4 from "../assets/photos/prinsip-sentrifugal-pompa.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "impelerPompaSentrifugal": {
    photo: { src: assetUrl(photo1), credit: "www.cdrpompe.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · IMPELER POMPA SENTRIFUGAL",
    note: "Roda bersudut berputar pompa yang melempar air keluar radial mengubah putarannya menjadi tekanan aliran rumahnya.",
    ready: true,
  },
  "rumahVolutePompa": {
    photo: { src: assetUrl(photo2), credit: "dghydroblue.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RUMAH VOLUTE POMPA",
    note: "Ruang siput logam sekeliling impeler yang mengubah kecepatan lemparan air menjadi tekanan alirannya ke saluran keluar.",
    ready: true,
  },
  "sumurDanTandonRumah": {
    photo: { src: assetUrl(photo3), credit: "www.electricmotorwaterpump.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SUMUR DAN TANDON RUMAH",
    note: "Sumber air yang pompanya sentrifugal naikkan ke tangki atas dan keran rumah penggunanya setiap hari.",
    ready: true,
  },
  "prinsipSentrifugalPompa": {
    photo: { src: assetUrl(photo4), credit: "www.mechstudies.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PRINSIP SENTRIFUGAL POMPA",
    note: "Hukum kecepatan radial impeler yang mengubah energi putar motor menjadi tekanan aliran air keluarnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "impelerPompaSentrifugal",
  "bab-1": "rumahVolutePompa",
  "bab-2": "sumurDanTandonRumah",
  "bab-3": "prinsipSentrifugalPompa",
  "bab-4": "impelerPompaSentrifugal",
  "vonis": "rumahVolutePompa",
  "sesudahnya": "sumurDanTandonRumah"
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
