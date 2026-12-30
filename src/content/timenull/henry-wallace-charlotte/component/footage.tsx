import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/henry-louis-wallace.jpg";
import photo2 from "../assets/photos/korban-perempuan-charlotte.jpg";
import photo3 from "../assets/photos/charlotte-carolina-utara.jpg";
import photo4 from "../assets/photos/eksekusi-suntik-mati-2025.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "henryLouisWallace": {
    photo: { src: assetUrl(photo1), credit: "www.refinery29.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HENRY LOUIS WALLACE",
    note: "Charlotte Strangler terpidana mati Carolina Utara atas tiga pembunuhan yang dieksekusi suntik mati pada 2025.",
    ready: true,
  },
  "korbanPerempuanCharlotte": {
    photo: { src: assetUrl(photo2), credit: "httpjournalsaolcomjenjer6steph.blogspot.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN PEREMPUAN CHARLOTTE",
    note: "Sembilan perempuan korban Wallace yang diatribusikan penyidik kepadanya di Charlotte antara 1990 dan 1994 di rumah-rumah mereka.",
    ready: true,
  },
  "charlotteCarolinaUtara": {
    photo: { src: assetUrl(photo3), credit: "travelzone.bestwestern.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · CHARLOTTE, CAROLINA UTARA",
    note: "Kota tempat Wallace membunuh perempuan-perempuan korbannya di rumah-rumah mereka antara 1990 dan 1994 sebelum ditangkap.",
    ready: true,
  },
  "eksekusiSuntikMati2025": {
    photo: { src: assetUrl(photo4), credit: "www.goodmorningamerica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSEKUSI SUNTIK MATI 2025",
    note: "Pelaksanaan hukuman mati Carolina Utara atas vonis Wallace pada Oktober 2025 sesudah banding panjangnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "henryLouisWallace",
  "bab-1": "korbanPerempuanCharlotte",
  "bab-2": "charlotteCarolinaUtara",
  "bab-3": "eksekusiSuntikMati2025",
  "bab-4": "henryLouisWallace",
  "vonis": "korbanPerempuanCharlotte",
  "sesudahnya": "charlotteCarolinaUtara"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
