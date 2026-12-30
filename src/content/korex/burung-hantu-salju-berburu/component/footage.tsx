import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/burung-hantu-salju.jpg";
import photo2 from "../assets/photos/leming-tundra-arktik.jpg";
import photo3 from "../assets/photos/tundra-arktik-musim-panas.jpg";
import photo4 from "../assets/photos/perburuan-burung-hantu-salju.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "burungHantuSalju": {
    photo: { src: assetUrl(photo1), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BURUNG HANTU SALJU",
    note: "Burung hantu Arktik berburu siang hari mengejar leming tundra dengan penglihatan dan pendengaran tajamnya.",
    ready: true,
  },
  "lemingTundraArktik": {
    photo: { src: assetUrl(photo2), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEMING TUNDRA ARKTIK",
    note: "Tikus kecil tundra mangsa utama burung hantu salju yang bersembunyi di bawah salju musim dinginnya.",
    ready: true,
  },
  "tundraArktikMusimPanas": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TUNDRA ARKTIK MUSIM PANAS",
    note: "Padang tundra tanpa pohon tempat burung hantu salju berburu siang hari di bawah matahari tengah malamnya.",
    ready: true,
  },
  "perburuanBurungHantuSalju": {
    photo: { src: assetUrl(photo4), credit: "www.365daysofbirds.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERBURUAN BURUNG HANTU SALJU",
    note: "Observasi lapangan perilaku diurnal dan pendengaran presisi burung hantu salju di tundra Arktik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "burungHantuSalju",
  "bab-1": "lemingTundraArktik",
  "bab-2": "tundraArktikMusimPanas",
  "bab-3": "perburuanBurungHantuSalju",
  "bab-4": "burungHantuSalju",
  "vonis": "lemingTundraArktik",
  "sesudahnya": "tundraArktikMusimPanas"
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
