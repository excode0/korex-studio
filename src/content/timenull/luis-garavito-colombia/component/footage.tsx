import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/luis-garavito.jpg";
import photo2 from "../assets/photos/anak-yang-melarikan-diri-1999.jpg";
import photo3 from "../assets/photos/kolombia.jpg";
import photo4 from "../assets/photos/138-dakwaan-terbukti.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "luisGaravito": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LUIS GARAVITO",
    note: "Terpidana Kolombia atas 138 dakwaan pembunuhan, wafat 2023 di penjara.",
    ready: true,
  },
  "anakYangMelarikanDiri1999": {
    photo: { src: assetUrl(photo2), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ANAK YANG MELARIKAN DIRI 1999",
    note: "Korban selamat yang laporannya memicu penangkapan Garavito.",
    ready: true,
  },
  "kolombia": {
    photo: { src: assetUrl(photo3), credit: "auralcrave.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOLOMBIA",
    note: "Negara tempat Garavito memburu korbannya antara 1992 dan 1999.",
    ready: true,
  },
  "138DakwaanTerbukti": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · 138 DAKWAAN TERBUKTI",
    note: "Putusan pengadilan Kolombia 2000 atas 138 dakwaan pembunuhan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "luisGaravito",
  "bab-1": "anakYangMelarikanDiri1999",
  "bab-2": "kolombia",
  "bab-3": "138DakwaanTerbukti",
  "bab-4": "luisGaravito",
  "vonis": "anakYangMelarikanDiri1999",
  "sesudahnya": "kolombia"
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
