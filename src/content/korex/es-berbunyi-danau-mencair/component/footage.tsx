import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gelembung-metan-danau.jpg";
import photo2 from "../assets/photos/es-danau-menipis.jpg";
import photo3 from "../assets/photos/danau-utara-musim-semi.jpg";
import photo4 from "../assets/photos/rekaman-bunyi-es-danau.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "gelembungMetanDanau": {
    photo: { src: assetUrl(photo1), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GELEMBUNG METAN DANAU",
    note: "Gas dari lumpur dasar danau yang terperangkap membeku di dalam es sepanjang musim dingin.",
    ready: true,
  },
  "esDanauMenipis": {
    photo: { src: assetUrl(photo2), credit: "www.uncovercolorado.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ES DANAU MENIPIS",
    note: "Lapisan es musim semi yang bergetar mengeluarkan bunyi nyanyian unik saat mencair.",
    ready: true,
  },
  "danauUtaraMusimSemi": {
    photo: { src: assetUrl(photo3), credit: "news.yorku.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DANAU UTARA MUSIM SEMI",
    note: "Danau pegunungan dan tundra tempat bunyi es paling sering terdengar saat mencair.",
    ready: true,
  },
  "rekamanBunyiEsDanau": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · REKAMAN BUNYI ES DANAU",
    note: "Dokumentasi audio nyanyian es yang beredar dari para peneliti dan pengamat danau.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "gelembungMetanDanau",
  "bab-1": "esDanauMenipis",
  "bab-2": "danauUtaraMusimSemi",
  "bab-3": "rekamanBunyiEsDanau",
  "bab-4": "gelembungMetanDanau",
  "vonis": "esDanauMenipis",
  "sesudahnya": "danauUtaraMusimSemi"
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
