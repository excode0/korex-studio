import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lidah-pelatuk-melingkar.webp";
import photo2 from "../assets/photos/tulang-hioid-pelatuk.webp";
import photo3 from "../assets/photos/hutan-global-berpohon.jpg";
import photo4 from "../assets/photos/anatomi-hioid-pelatuk.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lidahPelatukMelingkar": {
    photo: { src: assetUrl(photo1), credit: "www.rspb.org.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LIDAH PELATUK MELINGKAR",
    note: "Lidah sepanjang kepala yang melingkar mengelilingi tengkorak di bawah kulit pelatuk mematuk kayu.",
    ready: true,
  },
  "tulangHioidPelatuk": {
    photo: { src: assetUrl(photo2), credit: "ifunfact.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TULANG HIOID PELATUK",
    note: "Struktur tulang hioid panjang penopang lidah melingkar yang membentuk sistem guncangannya.",
    ready: true,
  },
  "hutanGlobalBerpohon": {
    photo: { src: assetUrl(photo3), credit: "vividmaps.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN GLOBAL BERPOHON",
    note: "Habitat pelatuk mematuk kayu mencari larva dengan lidah panjang melingkarnya setiap hari.",
    ready: true,
  },
  "anatomiHioidPelatuk": {
    photo: { src: assetUrl(photo4), credit: "pmc.ncbi.nlm.nih.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANATOMI HIOID PELATUK",
    note: "Pengamatan anatomi dan pemindaian yang memetakan jalur lidah melingkar mengelilingi tengkorak pelatuk.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lidahPelatukMelingkar",
  "bab-1": "tulangHioidPelatuk",
  "bab-2": "hutanGlobalBerpohon",
  "bab-3": "anatomiHioidPelatuk",
  "bab-4": "lidahPelatukMelingkar",
  "vonis": "tulangHioidPelatuk",
  "sesudahnya": "hutanGlobalBerpohon"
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
