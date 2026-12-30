import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/regenerasi-bintang-laut.png";
import photo2 from "../assets/photos/blastema.jpg";
import photo3 from "../assets/photos/dasar-laut-dangkal.jpg";
import photo4 from "../assets/photos/blastema-di-lokasi-luka.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "regenerasiBintangLaut": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · REGENERASI BINTANG LAUT",
    note: "Kemampuan menumbuhkan kembali lengan dan organ yang hilang setelah cedera.",
    ready: true,
  },
  "blastema": {
    photo: { src: assetUrl(photo2), credit: "www.nature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BLASTEMA",
    note: "Massa sel di lokasi luka yang memulai pertumbuhan ulang lengan.",
    ready: true,
  },
  "dasarLautDangkal": {
    photo: { src: assetUrl(photo3), credit: "www.thefactsite.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DASAR LAUT DANGKAL",
    note: "Habitat bintang laut yang lentur menghadapi predator dan cedera.",
    ready: true,
  },
  "blastemaDiLokasiLuka": {
    photo: { src: assetUrl(photo4), credit: "scitechdaily.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BLASTEMA DI LOKASI LUKA",
    note: "Mekanisme seluler pertumbuhan ulang lengan pada bintang laut yang cedera.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "regenerasiBintangLaut",
  "bab-1": "blastema",
  "bab-2": "dasarLautDangkal",
  "bab-3": "blastemaDiLokasiLuka",
  "bab-4": "regenerasiBintangLaut",
  "vonis": "blastema",
  "sesudahnya": "dasarLautDangkal"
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
