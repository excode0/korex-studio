import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kiwi.jpg";
import photo2 from "../assets/photos/lubang-hidung-ujung-paruh.jpg";
import photo3 from "../assets/photos/hutan-malam-selandia-baru.jpg";
import photo4 from "../assets/photos/anatomi-penciuman-kiwi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kiwi": {
    photo: { src: assetUrl(photo1), credit: "www.learnaboutnature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KIWI",
    note: "Burung tak bisa terbang Selandia Baru yang berburu malam lewat penciuman ujung paruhnya.",
    ready: true,
  },
  "lubangHidungUjungParuh": {
    photo: { src: assetUrl(photo2), credit: "www.luberaedibles.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LUBANG HIDUNG UJUNG PARUH",
    note: "Satu-satunya lubang hidung burung yang berada di ujung paruh, bukan di pangkalnya.",
    ready: true,
  },
  "hutanMalamSelandiaBaru": {
    photo: { src: assetUrl(photo3), credit: "ar.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN MALAM SELANDIA BARU",
    note: "Habitat lantai hutan tempat kiwi mengendus mangsa tanahnya di malam hari.",
    ready: true,
  },
  "anatomiPenciumanKiwi": {
    photo: { src: assetUrl(photo4), credit: "www.magnific.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANATOMI PENCIUMAN KIWI",
    note: "Dokumentasi ornitologi atas lubang hidung ujung paruh dan perilaku berburu malam kiwi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kiwi",
  "bab-1": "lubangHidungUjungParuh",
  "bab-2": "hutanMalamSelandiaBaru",
  "bab-3": "anatomiPenciumanKiwi",
  "bab-4": "kiwi",
  "vonis": "lubangHidungUjungParuh",
  "sesudahnya": "hutanMalamSelandiaBaru"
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
