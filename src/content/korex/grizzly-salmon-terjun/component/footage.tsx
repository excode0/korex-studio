import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/beruang-grizzly-katmai.jpg";
import photo2 from "../assets/photos/salmon-melompat-brooks.jpg";
import photo3 from "../assets/photos/air-terjun-brooks-alaska.jpg";
import photo4 from "../assets/photos/kamera-perburuan-brooks.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "beruangGrizzlyKatmai": {
    photo: { src: assetUrl(photo1), credit: "www.oneearth.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BERUANG GRIZZLY KATMAI",
    note: "Beruang cokelat Alaska raksasa yang menangkap salmon melompat di air terjun Sungai Brooks setiap musim panasnya.",
    ready: true,
  },
  "salmonMelompatBrooks": {
    photo: { src: assetUrl(photo2), credit: "www.skolaiimages.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SALMON MELOMPAT BROOKS",
    note: "Salmon Pasifik yang melompat menaiki air terjun Sungai Brooks menuju tempat pemijahan hulu musim panasnya.",
    ready: true,
  },
  "airTerjunBrooksAlaska": {
    photo: { src: assetUrl(photo3), credit: "www.alaskatravel.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · AIR TERJUN BROOKS, ALASKA",
    note: "Air terjun Taman Nasional Katmai tempat grizzly dan salmon bertemu spektakuler setiap musim panasnya.",
    ready: true,
  },
  "kameraPerburuanBrooks": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAMERA PERBURUAN BROOKS",
    note: "Dokumentasi taman nasional atas puluhan tahun perburuan grizzly pada salmon terjun Brooks yang melimpah.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "beruangGrizzlyKatmai",
  "bab-1": "salmonMelompatBrooks",
  "bab-2": "airTerjunBrooksAlaska",
  "bab-3": "kameraPerburuanBrooks",
  "bab-4": "beruangGrizzlyKatmai",
  "vonis": "salmonMelompatBrooks",
  "sesudahnya": "airTerjunBrooksAlaska"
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
