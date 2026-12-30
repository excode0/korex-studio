import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/erasto-mpemba.jpg";
import photo2 from "../assets/photos/denis-osborne.jpg";
import photo3 from "../assets/photos/tanzania.jpg";
import photo4 from "../assets/photos/artikel-mpemba-osborne-1969.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "erastoMpemba": {
    photo: { src: assetUrl(photo1), credit: "www.yourweather.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ERASTO MPEMBA",
    note: "Siswa Tanzania yang melaporkan pengamatan air panas membeku lebih cepat pada 1960-an.",
    ready: true,
  },
  "denisOsborne": {
    photo: { src: assetUrl(photo2), credit: "phys.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DENIS OSBORNE",
    note: "Fisikawan yang menerbitkan pengamatan Mpemba bersamanya pada 1969.",
    ready: true,
  },
  "tanzania": {
    photo: { src: assetUrl(photo3), credit: "uniquetimes.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TANZANIA",
    note: "Negeri asal Erasto Mpemba, tempat pengamatan awal dilaporkan.",
    ready: true,
  },
  "artikelMpembaOsborne1969": {
    photo: { src: assetUrl(photo4), credit: "polarpedia.eu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ARTIKEL MPEMBA & OSBORNE 1969",
    note: "Publikasi ilmiah yang memperkenalkan fenomena ini ke literatur fisika.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "erastoMpemba",
  "bab-1": "denisOsborne",
  "bab-2": "tanzania",
  "bab-3": "artikelMpembaOsborne1969",
  "bab-4": "erastoMpemba",
  "vonis": "denisOsborne",
  "sesudahnya": "tanzania"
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
