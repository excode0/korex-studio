import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/frisson-musical-chills.jpg";
import photo2 from "../assets/photos/salimpoor-et-al-2011.jpg";
import photo3 from "../assets/photos/teater-dan-headphone.jpg";
import photo4 from "../assets/photos/pencitraan-dopamin-2011.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "frissonMusicalChills": {
    photo: { src: assetUrl(photo1), credit: "www.kickstarter.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FRISSON (MUSICAL CHILLS)",
    note: "Sensasi merinding akibat puncak musik yang dialami sebagian besar pendengar.",
    ready: true,
  },
  "salimpoorEtAl2011": {
    photo: { src: assetUrl(photo2), credit: "m.vk.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SALIMPOOR ET AL. 2011",
    note: "Penelitian pencitraan otak yang memetakan dopamin saat antisipasi dan puncak musik.",
    ready: true,
  },
  "teaterDanHeadphone": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TEATER DAN HEADPHONE",
    note: "Tempat frisson paling sering dipicu oleh musik live dan rekaman favorit.",
    ready: true,
  },
  "pencitraanDopamin2011": {
    photo: { src: assetUrl(photo4), credit: "music.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENCITRAAN DOPAMIN 2011",
    note: "Studi PET/fMRI yang merekam pelepasan dopamin pada antisipasi dan puncak lagu favorit.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "frissonMusicalChills",
  "bab-1": "salimpoorEtAl2011",
  "bab-2": "teaterDanHeadphone",
  "bab-3": "pencitraanDopamin2011",
  "bab-4": "frissonMusicalChills",
  "vonis": "salimpoorEtAl2011",
  "sesudahnya": "teaterDanHeadphone"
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
