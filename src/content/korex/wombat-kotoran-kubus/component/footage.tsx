import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/wombat-biasa.jpg";
import photo2 from "../assets/photos/usus-elastis-wombat.jpg";
import photo3 from "../assets/photos/hutan-dan-semak-australia.jpg";
import photo4 from "../assets/photos/studi-anatomi-usus-wombat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "wombatBiasa": {
    photo: { src: assetUrl(photo1), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · WOMBAT BIASA",
    note: "Marsupial penggali Australia penghasil satu-satunya kotoran kubus di dunia hewan.",
    ready: true,
  },
  "ususElastisWombat": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · USUS ELASTIS WOMBAT",
    note: "Usus bersegmen elastis berbeda kekerasan yang membentuk kubus kotoran secara ritmis.",
    ready: true,
  },
  "hutanDanSemakAustralia": {
    photo: { src: assetUrl(photo3), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN DAN SEMAK AUSTRALIA",
    note: "Habitat tempat wombat menandai teritorialnya dengan tumpukan kubus kotoran di batu dan kayu.",
    ready: true,
  },
  "studiAnatomiUsusWombat": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STUDI ANATOMI USUS WOMBAT",
    note: "Penelitian elastisitas usus yang menjelaskan pembentukan kubus kotoran wombat secara mekanis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "wombatBiasa",
  "bab-1": "ususElastisWombat",
  "bab-2": "hutanDanSemakAustralia",
  "bab-3": "studiAnatomiUsusWombat",
  "bab-4": "wombatBiasa",
  "vonis": "ususElastisWombat",
  "sesudahnya": "hutanDanSemakAustralia"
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
