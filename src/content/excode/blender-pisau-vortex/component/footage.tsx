import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pisau-blender-berputar.png";
import photo2 from "../assets/photos/pusaran-vortex-cairan.jpg";
import photo3 from "../assets/photos/dapur-pagi-pengguna-blender.jpg";
import photo4 from "../assets/photos/gaya-sentrifugal-pisau-blender.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pisauBlenderBerputar": {
    photo: { src: assetUrl(photo1), credit: "worldofblenders.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PISAU BLENDER BERPUTAR",
    note: "Rakit pisau logam dasar tabung yang berputar belasan ribu RPM menciptakan vortex pencincang bahan minumannya.",
    ready: true,
  },
  "pusaranVortexCairan": {
    photo: { src: assetUrl(photo2), credit: "forums.crateentertainment.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PUSARAN VORTEX CAIRAN",
    note: "Aliran cairan berputar tabung yang menarik bahan turun berulang kali ke mata pisau blender berputar di dasarnya.",
    ready: true,
  },
  "dapurPagiPenggunaBlender": {
    photo: { src: assetUrl(photo3), credit: "nl.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR PAGI PENGGUNA BLENDER",
    note: "Meja dapur tempat blender vortex mencincang buah dan es menjadi minuman halus setiap paginya.",
    ready: true,
  },
  "gayaSentrifugalPisauBlender": {
    photo: { src: assetUrl(photo4), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · GAYA SENTRIFUGAL PISAU BLENDER",
    note: "Lemparan radial mata pisau berputar yang melempar bahan tercincang keluar lalu vortex menariknya turun lagi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pisauBlenderBerputar",
  "bab-1": "pusaranVortexCairan",
  "bab-2": "dapurPagiPenggunaBlender",
  "bab-3": "gayaSentrifugalPisauBlender",
  "bab-4": "pisauBlenderBerputar",
  "vonis": "pusaranVortexCairan",
  "sesudahnya": "dapurPagiPenggunaBlender"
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
