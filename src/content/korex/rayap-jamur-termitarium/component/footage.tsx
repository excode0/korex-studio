import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rayap-macrotermes.jpg";
import photo2 from "../assets/photos/termitarium-bertingkat.jpg";
import photo3 from "../assets/photos/sabana-afrika-kering.jpg";
import photo4 from "../assets/photos/pengukuran-suhu-termitarium.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rayapMacrotermes": {
    photo: { src: assetUrl(photo1), credit: "www.singaporegeographic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RAYAP MACROTERMES",
    note: "Rayap Afrika pemelihara kebun jamur di dalam termitarium bertingkat pengatur iklimnya.",
    ready: true,
  },
  "termitariumBertingkat": {
    photo: { src: assetUrl(photo2), credit: "interestingengineering.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERMITARIUM BERTINGKAT",
    note: "Gundukan sarang bersaluran udara yang menjaga suhu kebun jamur stabil di gurun ekstrem.",
    ready: true,
  },
  "sabanaAfrikaKering": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SABANA AFRIKA KERING",
    note: "Habitat tahunan tempat gundukan rayap jamur menjulang mengatur iklim mikro koloninya.",
    ready: true,
  },
  "pengukuranSuhuTermitarium": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN SUHU TERMITARIUM",
    note: "Data lapangan yang menunjukkan stabilitas suhu internal sarang rayap di tengah gurun panas.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rayapMacrotermes",
  "bab-1": "termitariumBertingkat",
  "bab-2": "sabanaAfrikaKering",
  "bab-3": "pengukuranSuhuTermitarium",
  "bab-4": "rayapMacrotermes",
  "vonis": "termitariumBertingkat",
  "sesudahnya": "sabanaAfrikaKering"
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
