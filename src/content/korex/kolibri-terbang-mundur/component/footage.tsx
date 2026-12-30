import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kolibri-terbang-mundur.jpg";
import photo2 from "../assets/photos/sendi-bahu-kolibri.jpg";
import photo3 from "../assets/photos/taman-bunga-amerika.jpg";
import photo4 from "../assets/photos/anatomi-sayap-kolibri.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kolibriTerbangMundur": {
    photo: { src: assetUrl(photo1), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KOLIBRI TERBANG MUNDUR",
    note: "Satu-satunya burung di dunia yang dapat melayang diam dan terbang mundur dari bunga.",
    ready: true,
  },
  "sendiBahuKolibri": {
    photo: { src: assetUrl(photo2), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SENDI BAHU KOLIBRI",
    note: "Sendi bahu unik pemutar sayap pola delapan yang memungkinkan kolibri melayang dan mundur.",
    ready: true,
  },
  "tamanBungaAmerika": {
    photo: { src: assetUrl(photo3), credit: "www.touristsecrets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TAMAN BUNGA AMERIKA",
    note: "Habitat bunga nektar tempat kolibri melayang mundur menjilati bunga setiap pagi harinya.",
    ready: true,
  },
  "anatomiSayapKolibri": {
    photo: { src: assetUrl(photo4), credit: "www.psu.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANATOMI SAYAP KOLIBRI",
    note: "Studi penerbangan yang memetakan putaran sayap delapan kolibri untuk terbang mundur dan melayang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kolibriTerbangMundur",
  "bab-1": "sendiBahuKolibri",
  "bab-2": "tamanBungaAmerika",
  "bab-3": "anatomiSayapKolibri",
  "bab-4": "kolibriTerbangMundur",
  "vonis": "sendiBahuKolibri",
  "sesudahnya": "tamanBungaAmerika"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
