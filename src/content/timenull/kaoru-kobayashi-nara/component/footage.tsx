import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kaoru-kobayashi.jpg";
import photo2 from "../assets/photos/kaede-araki.jpg";
import photo3 from "../assets/photos/nara-jepang.jpg";
import photo4 from "../assets/photos/vonis-mati-2006.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kaoruKobayashi": {
    photo: { src: assetUrl(photo1), credit: "www.tvinsider.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAORU KOBAYASHI",
    note: "Terpidana mati penculik dan pembunuh Kaede Araki yang digantung Jepang pada 2013.",
    ready: true,
  },
  "kaedeAraki": {
    photo: { src: assetUrl(photo2), credit: "mydramalist.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAEDE ARAKI",
    note: "Anak tujuh tahun korban penculikan dan pembunuhan Kobayashi di Nara pada 2004.",
    ready: true,
  },
  "naraJepang": {
    photo: { src: assetUrl(photo3), credit: "www.ozon.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · NARA, JEPANG",
    note: "Kota tempat Kobayashi menculik Kaede Araki dari jalanan pada November 2004.",
    ready: true,
  },
  "vonisMati2006": {
    photo: { src: assetUrl(photo4), credit: "wegreenkw.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI 2006",
    note: "Putusan pengadilan Jepang atas penculikan dan pembunuhan Kaede Araki oleh Kobayashi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kaoruKobayashi",
  "bab-1": "kaedeAraki",
  "bab-2": "naraJepang",
  "bab-3": "vonisMati2006",
  "bab-4": "kaoruKobayashi",
  "vonis": "kaedeAraki",
  "sesudahnya": "naraJepang"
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
