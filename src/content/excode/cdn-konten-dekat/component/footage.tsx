import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/server-tepi-edge.png";
import photo2 from "../assets/photos/akamai-1998.jpg";
import photo3 from "../assets/photos/ratusan-kota-dunia.jpg";
import photo4 from "../assets/photos/pengarahan-anycast.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "serverTepiEdge": {
    photo: { src: assetUrl(photo1), credit: "directiveconsulting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERVER TEPI (EDGE)",
    note: "Salinan konten di kota terdekat pengguna yang disajikan cepat.",
    ready: true,
  },
  "akamai1998": {
    photo: { src: assetUrl(photo2), credit: "Billykamenides, on behalf of Akamai Technologies", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · AKAMAI 1998",
    note: "Perusahaan CDN komersial pionir yang didirikan pada 1998.",
    ready: true,
  },
  "ratusanKotaDunia": {
    photo: { src: assetUrl(photo3), credit: "skillbox.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RATUSAN KOTA DUNIA",
    note: "Lokasi point-of-presence CDN yang melayani konten paling dekat.",
    ready: true,
  },
  "pengarahanAnycast": {
    photo: { src: assetUrl(photo4), credit: "www.hostwinds.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGARAHAN ANYCAST",
    note: "Mekanisme routing yang mengirim permintaan pengguna ke tepi terdekat secara otomatis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "serverTepiEdge",
  "bab-1": "akamai1998",
  "bab-2": "ratusanKotaDunia",
  "bab-3": "pengarahanAnycast",
  "bab-4": "serverTepiEdge",
  "vonis": "akamai1998",
  "sesudahnya": "ratusanKotaDunia"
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
