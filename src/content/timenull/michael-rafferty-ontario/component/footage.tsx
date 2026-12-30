import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/michael-thomas-rafferty.jpg";
import photo2 from "../assets/photos/victoria-stafford.jpg";
import photo3 from "../assets/photos/woodstock-ontario.jpg";
import photo4 from "../assets/photos/vonis-seumur-hidup-2012.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "michaelThomasRafferty": {
    photo: { src: assetUrl(photo1), credit: "www.huffpost.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MICHAEL THOMAS RAFFERTY",
    note: "Terpidana seumur hidup Kanada atas penculikan dan pembunuhan Victoria Stafford 2009 yang tetap dipenjara.",
    ready: true,
  },
  "victoriaStafford": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VICTORIA STAFFORD",
    note: "Anak delapan tahun korban penculikan dan pembunuhan Rafferty di Woodstock Ontario pada April 2009.",
    ready: true,
  },
  "woodstockOntario": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WOODSTOCK, ONTARIO",
    note: "Kota tempat Rafferty menculik Victoria Stafford dari jalan pada April 2009 sebelum membunuhnya malam yang sama.",
    ready: true,
  },
  "vonisSeumurHidup2012": {
    photo: { src: assetUrl(photo4), credit: "www.dailymail.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS SEUMUR HIDUP 2012",
    note: "Putusan pengadilan Kanada atas pembunuhan Victoria Stafford oleh Rafferty dengan seumur hidup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "michaelThomasRafferty",
  "bab-1": "victoriaStafford",
  "bab-2": "woodstockOntario",
  "bab-3": "vonisSeumurHidup2012",
  "bab-4": "michaelThomasRafferty",
  "vonis": "victoriaStafford",
  "sesudahnya": "woodstockOntario"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
