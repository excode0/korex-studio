import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/paruh-gergaji-sawfish.webp";
import photo2 from "../assets/photos/gigi-lateral-paruh-sawfish.jpg";
import photo3 from "../assets/photos/muara-dan-dasar-laut-tropis.jpg";
import photo4 from "../assets/photos/fungsi-paruh-sawfish-ganda.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "paruhGergajiSawfish": {
    photo: { src: assetUrl(photo1), credit: "www.discoverwildlife.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PARUH GERGAJI SAWFISH",
    note: "Moncong datar memanjang bergigi lateral yang berfungsi sensor listrik sekaligus senjata serang dasar laut tropisnya.",
    ready: true,
  },
  "gigiLateralParuhSawfish": {
    photo: { src: assetUrl(photo2), credit: "www.australiangeographic.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GIGI LATERAL PARUH SAWFISH",
    note: "Deretan gigi tajam sepanjang paruh gergaji yang menusuk mangsa saat paruh itu diayunkan menyambar ikan dasarnya.",
    ready: true,
  },
  "muaraDanDasarLautTropis": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MUARA DAN DASAR LAUT TROPIS",
    note: "Perairan dangkal tropis berlumpur tempat sawfish berparuh gergaji berburu ikan dasar lautnya setiap hari.",
    ready: true,
  },
  "fungsiParuhSawfishGanda": {
    photo: { src: assetUrl(photo4), credit: "de.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FUNGSI PARUH SAWFISH GANDA",
    note: "Penelitian sensorik yang membuktikan paruh gergaji sawfish mendeteksi medan listrik mangsa sekaligus menyerangnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "paruhGergajiSawfish",
  "bab-1": "gigiLateralParuhSawfish",
  "bab-2": "muaraDanDasarLautTropis",
  "bab-3": "fungsiParuhSawfishGanda",
  "bab-4": "paruhGergajiSawfish",
  "vonis": "gigiLateralParuhSawfish",
  "sesudahnya": "muaraDanDasarLautTropis"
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
