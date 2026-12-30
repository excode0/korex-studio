import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/medium-udara-bersama-wifi.jpg";
import photo2 from "../assets/photos/router-rumah.png";
import photo3 from "../assets/photos/rumah-padat-perangkat.jpg";
import photo4 from "../assets/photos/analisis-kanal-wifi.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mediumUdaraBersamaWifi": {
    photo: { src: assetUrl(photo1), credit: "www.picochip.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MEDIUM UDARA BERSAMA WIFI",
    note: "Saluran radio satu kanal yang hanya boleh dipakai satu perangkat bicara pada satu saat.",
    ready: true,
  },
  "routerRumah": {
    photo: { src: assetUrl(photo2), credit: "helptechco.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ROUTER RUMAH",
    note: "Pengatur lalu lintas udara rumah yang membagi giliran bicara antar perangkat terhubung.",
    ready: true,
  },
  "rumahPadatPerangkat": {
    photo: { src: assetUrl(photo3), credit: "www.ixbt.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUMAH PADAT PERANGKAT",
    note: "Lingkungan dengan puluhan gawai terhubung yang berebut giliran bicara pada router yang sama.",
    ready: true,
  },
  "analisisKanalWifi": {
    photo: { src: assetUrl(photo4), credit: "www.digitalcitizen.life", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANALISIS KANAL WIFI",
    note: "Pemetaan jaringan tetangga pada kanal yang sama yang menyebabkan interferensi dan tunggu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mediumUdaraBersamaWifi",
  "bab-1": "routerRumah",
  "bab-2": "rumahPadatPerangkat",
  "bab-3": "analisisKanalWifi",
  "bab-4": "mediumUdaraBersamaWifi",
  "vonis": "routerRumah",
  "sesudahnya": "rumahPadatPerangkat"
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
