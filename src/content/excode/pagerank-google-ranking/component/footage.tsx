import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pagerank.webp";
import photo2 from "../assets/photos/larry-page-sergey-brin.jpg";
import photo3 from "../assets/photos/indeks-web-google.webp";
import photo4 from "../assets/photos/makalah-pagerank-1998.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pagerank": {
    photo: { src: assetUrl(photo1), credit: "www.iseo.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PAGERANK",
    note: "Skor kepentingan halaman berdasarkan tautan masuk berbobot.",
    ready: true,
  },
  "larryPageSergeyBrin": {
    photo: { src: assetUrl(photo2), credit: "Stansfield PL", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · LARRY PAGE & SERGEY BRIN",
    note: "Duo Stanford pencipta PageRank dan pendiri Google.",
    ready: true,
  },
  "indeksWebGoogle": {
    photo: { src: assetUrl(photo3), credit: "www.rush-analytics.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INDEKS WEB GOOGLE",
    note: "Basis data halaman yang diberi peringkat oleh PageRank dan penerusnya.",
    ready: true,
  },
  "makalahPagerank1998": {
    photo: { src: assetUrl(photo4), credit: "seranking.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MAKALAH PAGERANK 1998",
    note: "Paper ‘The Anatomy of a Large-Scale Hypertextual Web Search Engine’.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pagerank",
  "bab-1": "larryPageSergeyBrin",
  "bab-2": "indeksWebGoogle",
  "bab-3": "makalahPagerank1998",
  "bab-4": "pagerank",
  "vonis": "larryPageSergeyBrin",
  "sesudahnya": "indeksWebGoogle"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
