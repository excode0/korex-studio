import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tidur-rem.png";
import photo2 from "../assets/photos/aserinsky-kleitman.jpg";
import photo3 from "../assets/photos/otak-yang-sedang-tidur.png";
import photo4 from "../assets/photos/penemuan-rem-1953.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tidurRem": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TIDUR REM",
    note: "Fase tidur dengan gerakan mata cepat dan mimpi vivid.",
    ready: true,
  },
  "aserinskyKleitman": {
    photo: { src: assetUrl(photo2), credit: "www.epainassist.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ASERINSKY & KLEITMAN",
    note: "Duo peneliti yang menemukan dan menamai fase REM pada 1953.",
    ready: true,
  },
  "otakYangSedangTidur": {
    photo: { src: assetUrl(photo3), credit: "wiki2.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OTAK YANG SEDANG TIDUR",
    note: "Panggung bioskop malam tempat mimpi REM diputar.",
    ready: true,
  },
  "penemuanRem1953": {
    photo: { src: assetUrl(photo4), credit: "sleepopolis.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENEMUAN REM 1953",
    note: "Pengamatan gerakan mata cepat saat tidur yang membuka riset mimpi modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tidurRem",
  "bab-1": "aserinskyKleitman",
  "bab-2": "otakYangSedangTidur",
  "bab-3": "penemuanRem1953",
  "bab-4": "tidurRem",
  "vonis": "aserinskyKleitman",
  "sesudahnya": "otakYangSedangTidur"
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
