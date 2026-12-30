import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pari-manta-raksasa-tujuh-meter.jpg";
import photo2 from "../assets/photos/mulut-lebar-penyaring-manta.jpg";
import photo3 from "../assets/photos/samudra-tropis-hangat-global.jpg";
import photo4 from "../assets/photos/penyaringan-plankton-pari-manta.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pariMantaRaksasaTujuhMeter": {
    photo: { src: assetUrl(photo1), credit: "angari.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PARI MANTA RAKSASA TUJUH METER",
    note: "Iwak pari terbesar dunia bersayap tujuh meter penyaring plankton samudra tropis dengan mulut lebarnya yang terbuka meluncur.",
    ready: true,
  },
  "mulutLebarPenyaringManta": {
    photo: { src: assetUrl(photo2), credit: "mantarayadvocates.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MULUT LEBAR PENYARING MANTA",
    note: "Mulut depan pari manta yang terbuka lebar menyaring plankton dari air mengalir melalui pelat-pelat insangnya saat meluncur.",
    ready: true,
  },
  "samudraTropisHangatGlobal": {
    photo: { src: assetUrl(photo3), credit: "wallpapers.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAMUDRA TROPIS HANGAT GLOBAL",
    note: "Perairan hangat tropis tempat pari manta raksasa meluncur menyaring plankton kaya arus-arusnya di seluruh samudra dunia.",
    ready: true,
  },
  "penyaringanPlanktonPariManta": {
    photo: { src: assetUrl(photo4), credit: "za.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENYARINGAN PLANKTON PARI MANTA",
    note: "Pengamatan biologi kelautan atas mekanisme penyaring plankton mulut lebar dan pelat insang pari manta raksasanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pariMantaRaksasaTujuhMeter",
  "bab-1": "mulutLebarPenyaringManta",
  "bab-2": "samudraTropisHangatGlobal",
  "bab-3": "penyaringanPlanktonPariManta",
  "bab-4": "pariMantaRaksasaTujuhMeter",
  "vonis": "mulutLebarPenyaringManta",
  "sesudahnya": "samudraTropisHangatGlobal"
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
