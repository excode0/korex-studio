import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/robert-benjamin-rhoades.jpg";
import photo2 from "../assets/photos/regina-walters.jpg";
import photo3 from "../assets/photos/arizona-amerika-serikat.jpg";
import photo4 from "../assets/photos/vonis-seumur-hidup-1992.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "robertBenjaminRhoades": {
    photo: { src: assetUrl(photo1), credit: "murderpedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ROBERT BENJAMIN RHOADES",
    note: "Sopir truk Arizona terpidana seumur hidup pembunuhan Regina Walters pengaku tiga pembunuhan truknya yang masih dipenjara.",
    ready: true,
  },
  "reginaWalters": {
    photo: { src: assetUrl(photo2), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · REGINA WALTERS",
    note: "Remaja 14 tahun korban pembunuhan Rhoades di Arizona pada Februari 1990 yang menjadi dakwaan vonis seumur hidupnya.",
    ready: true,
  },
  "arizonaAmerikaSerikat": {
    photo: { src: assetUrl(photo3), credit: "www.deezer.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ARIZONA, AMERIKA SERIKAT",
    note: "Negara bagian tempat Rhoades ditangkap patroli jalan raya dengan Walters sekarat di truknya pada April 1990.",
    ready: true,
  },
  "vonisSeumurHidup1992": {
    photo: { src: assetUrl(photo4), credit: "thecinemaholic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS SEUMUR HIDUP 1992",
    note: "Putusan pengadilan Arizona atas pembunuhan Regina Walters oleh Rhoades dengan seumur hidup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "robertBenjaminRhoades",
  "bab-1": "reginaWalters",
  "bab-2": "arizonaAmerikaSerikat",
  "bab-3": "vonisSeumurHidup1992",
  "bab-4": "robertBenjaminRhoades",
  "vonis": "reginaWalters",
  "sesudahnya": "arizonaAmerikaSerikat"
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
