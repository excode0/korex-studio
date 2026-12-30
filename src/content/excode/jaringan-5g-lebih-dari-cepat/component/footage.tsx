import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/embb.png";
import photo2 from "../assets/photos/urllc.jpg";
import photo3 from "../assets/photos/kota-dan-pabrik-pintar.jpg";
import photo4 from "../assets/photos/antena-beamforming-massif.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "embb": {
    photo: { src: assetUrl(photo1), credit: "www.cnews.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · EMBB",
    note: "Kelas pemakaian 5G untuk throughput data seluler sangat tinggi.",
    ready: true,
  },
  "urllc": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · URLLC",
    note: "Kelas pemakaian latensi sangat rendah andal untuk kontrol waktu-nyata.",
    ready: true,
  },
  "kotaDanPabrikPintar": {
    photo: { src: assetUrl(photo3), credit: "www.antaranews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOTA DAN PABRIK PINTAR",
    note: "Lingkungan tempat ketiga janji 5G paling terasa manfaatnya.",
    ready: true,
  },
  "antenaBeamformingMassif": {
    photo: { src: assetUrl(photo4), credit: "comba-telecom.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANTENA BEAMFORMING MASSIF",
    note: "Teknologi pengarahan sinyal 5G ke perangkat spesifik, bukan menyebar.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "embb",
  "bab-1": "urllc",
  "bab-2": "kotaDanPabrikPintar",
  "bab-3": "antenaBeamformingMassif",
  "bab-4": "embb",
  "vonis": "urllc",
  "sesudahnya": "kotaDanPabrikPintar"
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
