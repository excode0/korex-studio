import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/laba-darwin-caerostris.jpg";
import photo2 from "../assets/photos/sutra-spidroin-darwin.jpg";
import photo3 from "../assets/photos/sungai-hutan-madagaskar.jpg";
import photo4 from "../assets/photos/pengukuran-kekuatan-sutra-darwin.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "labaDarwinCaerostris": {
    photo: { src: assetUrl(photo1), credit: "gr.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LABA DARWIN CAEROSTRIS",
    note: "Laba-laba kulit kayu Madagaskar penenun jaring menyeberangi sungai dengan sutra terkuat terukur.",
    ready: true,
  },
  "sutraSpidroinDarwin": {
    photo: { src: assetUrl(photo2), credit: "in.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SUTRA SPIDROIN DARWIN",
    note: "Serat protein superkuat penenun jaring laba Darwin yang menahan tarikan tertinggi material biologis.",
    ready: true,
  },
  "sungaiHutanMadagaskar": {
    photo: { src: assetUrl(photo3), credit: "pictures.butlernature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SUNGAI HUTAN MADAGASKAR",
    note: "Aliran hutan tempat laba Darwin menenun jaring raksasanya melintasi sungai untuk menangkap serangga.",
    ready: true,
  },
  "pengukuranKekuatanSutraDarwin": {
    photo: { src: assetUrl(photo4), credit: "laughingsquid.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN KEKUATAN SUTRA DARWIN",
    note: "Uji laboratorium 2010 yang menetapkan sutra Caerostris darwini terkuat di antara material biologis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "labaDarwinCaerostris",
  "bab-1": "sutraSpidroinDarwin",
  "bab-2": "sungaiHutanMadagaskar",
  "bab-3": "pengukuranKekuatanSutraDarwin",
  "bab-4": "labaDarwinCaerostris",
  "vonis": "sutraSpidroinDarwin",
  "sesudahnya": "sungaiHutanMadagaskar"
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
