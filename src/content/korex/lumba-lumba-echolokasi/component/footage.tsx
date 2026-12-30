import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/echolokasi-lumba-hidung-botol.jpg";
import photo2 from "../assets/photos/melon-dahi-lumba-lumba.jpg";
import photo3 from "../assets/photos/laut-dangkal-tropis-sedang.jpg";
import photo4 from "../assets/photos/biosonar-lumba-lumba-hidung-botol.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "echolokasiLumbaHidungBotol": {
    photo: { src: assetUrl(photo1), credit: "encyclopedia.pub", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ECHOLOKASI LUMBA HIDUNG BOTOL",
    note: "Sistem sonar biologis lumba-lumba yang klik ultrasonik dahinya memantul dari mangsa dan rintangan bawah air keruh habitatnya.",
    ready: true,
  },
  "melonDahiLumbaLumba": {
    photo: { src: assetUrl(photo2), credit: "www.bigfishexpeditions.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MELON DAHI LUMBA-LUMBA",
    note: "Organ lemak dahi lumba-lumba yang berfungsi sebagai lensa akustik pemfokus klik sonar hidungnya ke depan lingkungannya.",
    ready: true,
  },
  "lautDangkalTropisSedang": {
    photo: { src: assetUrl(photo3), credit: "www.bbc.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAUT DANGKAL TROPIS SEDANG",
    note: "Perairan dangkal tempat lumba-lumba hidung botol berburu ikan memakai echolocation sonar dahinya setiap hari.",
    ready: true,
  },
  "biosonarLumbaLumbaHidungBotol": {
    photo: { src: assetUrl(photo4), credit: "www.nature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BIOSONAR LUMBA-LUMBA HIDUNG BOTOL",
    note: "Penelitian akustik yang memetakan klik sonar dan pantulan rahang lumba-lumba hidung botol di perairan dangkalnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "echolokasiLumbaHidungBotol",
  "bab-1": "melonDahiLumbaLumba",
  "bab-2": "lautDangkalTropisSedang",
  "bab-3": "biosonarLumbaLumbaHidungBotol",
  "bab-4": "echolokasiLumbaHidungBotol",
  "vonis": "melonDahiLumbaLumba",
  "sesudahnya": "lautDangkalTropisSedang"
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
