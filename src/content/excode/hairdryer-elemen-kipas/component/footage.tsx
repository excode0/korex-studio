import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/elemen-nichrome-hair-dryer.jpg";
import photo2 from "../assets/photos/kipas-motor-hair-dryer.jpg";
import photo3 from "../assets/photos/kamar-mandi-rumah-pagi-hari.jpg";
import photo4 from "../assets/photos/nosel-hair-dryer-pengarah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "elemenNichromeHairDryer": {
    photo: { src: assetUrl(photo1), credit: "vega.am", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ELEMEN NICHROME HAIR DRYER",
    note: "Kumparan nikrom pemanas udara hair dryer yang berpendar memanaskan aliran udara kipasnya menuju rambut basah penggunanya.",
    ready: true,
  },
  "kipasMotorHairDryer": {
    photo: { src: assetUrl(photo2), credit: "nl.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KIPAS MOTOR HAIR DRYER",
    note: "Motor kipas kecil hair dryer yang menarik udara ruangan masuk mendorongnya melewati elemen nichrome panasnya ke rambut penggunanya.",
    ready: true,
  },
  "kamarMandiRumahPagiHari": {
    photo: { src: assetUrl(photo3), credit: "aquasystems.am", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAMAR MANDI RUMAH PAGI HARI",
    note: "Tempat hair dryer elemen kipasnya mengeringkan rambut basah penggunanya setiap pagi sebelum beraktivitas sehari-harinya.",
    ready: true,
  },
  "noselHairDryerPengarah": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · NOSEL HAIR DRYER PENGARAH",
    note: "Mulut depan hair dryer yang memusatkan hembusan udara panasnya ke batang-batang rambut basah penggunanya saat pengeringan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "elemenNichromeHairDryer",
  "bab-1": "kipasMotorHairDryer",
  "bab-2": "kamarMandiRumahPagiHari",
  "bab-3": "noselHairDryerPengarah",
  "bab-4": "elemenNichromeHairDryer",
  "vonis": "kipasMotorHairDryer",
  "sesudahnya": "kamarMandiRumahPagiHari"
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
