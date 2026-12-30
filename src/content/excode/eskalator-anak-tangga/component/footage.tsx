import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pijakan-logam-eskalator.webp";
import photo2 from "../assets/photos/rantai-penggerak-eskalator.jpg";
import photo3 from "../assets/photos/mal-dan-stasiun-transit.jpg";
import photo4 from "../assets/photos/rel-pemandu-pijakan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pijakanLogamEskalator": {
    photo: { src: assetUrl(photo1), credit: "www.unilad.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PIJAKAN LOGAM ESKALATOR",
    note: "Anak tangga logam saling terhubung rantai yang terlipat menjadi tangga sejati di permukaan eskalatornya.",
    ready: true,
  },
  "rantaiPenggerakEskalator": {
    photo: { src: assetUrl(photo2), credit: "syney-elevator.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RANTAI PENGGERAK ESKALATOR",
    note: "Rantai baja raksasa penghubung seluruh pijakan yang berputar mengelilingi sproket ujung atas bawahnya.",
    ready: true,
  },
  "malDanStasiunTransit": {
    photo: { src: assetUrl(photo3), credit: "www.antaranews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MAL DAN STASIUN TRANSIT",
    note: "Tempat eskalator membawa kerumunan penumpang antarlantai dengan tangga berjalannya setiap hari.",
    ready: true,
  },
  "relPemanduPijakan": {
    photo: { src: assetUrl(photo4), credit: "en.escalator-part.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · REL PEMANDU PIJAKAN",
    note: "Rel lengkung internal yang memaksa pijakan melengkung terangkat menjadi tangga dan mendatar kembali.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pijakanLogamEskalator",
  "bab-1": "rantaiPenggerakEskalator",
  "bab-2": "malDanStasiunTransit",
  "bab-3": "relPemanduPijakan",
  "bab-4": "pijakanLogamEskalator",
  "vonis": "rantaiPenggerakEskalator",
  "sesudahnya": "malDanStasiunTransit"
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
