import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ikan-angler-betina.jpg";
import photo2 from "../assets/photos/bakteri-bioluminesen.png";
import photo3 from "../assets/photos/zona-bathial-laut-dalam.jpg";
import photo4 from "../assets/photos/organ-esca-bercahaya.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "ikanAnglerBetina": {
    photo: { src: assetUrl(photo1), credit: "www.livescience.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · IKAN ANGLER BETINA",
    note: "Ikan laut dalam yang menggantung lentera bercahaya berisi bakteri di atas mulutnya.",
    ready: true,
  },
  "bakteriBioluminesen": {
    photo: { src: assetUrl(photo2), credit: "www.popsci.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BAKTERI BIOLUMINESEN",
    note: "Bakteri simbiotik penghasil cahaya yang bercahaya di dalam organ esca ikan angler.",
    ready: true,
  },
  "zonaBathialLautDalam": {
    photo: { src: assetUrl(photo3), credit: "news.cgtn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ZONA BATHIAL LAUT DALAM",
    note: "Kedalaman ratusan meter tanpa cahaya Matahari tempat angler berburu dengan umpan lentera.",
    ready: true,
  },
  "organEscaBercahaya": {
    photo: { src: assetUrl(photo4), credit: "ocean.si.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ORGAN ESCA BERCAHAYA",
    note: "Lentera berisi bakteri simbiotik yang menjadi umpan ikan angler di gelap abadi laut dalam.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "ikanAnglerBetina",
  "bab-1": "bakteriBioluminesen",
  "bab-2": "zonaBathialLautDalam",
  "bab-3": "organEscaBercahaya",
  "bab-4": "ikanAnglerBetina",
  "vonis": "bakteriBioluminesen",
  "sesudahnya": "zonaBathialLautDalam"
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
