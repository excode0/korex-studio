import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/peter-k-rten.webp";
import photo2 from "../assets/photos/maria-budlik.jpg";
import photo3 from "../assets/photos/d-sseldorf-jerman.jpg";
import photo4 from "../assets/photos/vonis-1931.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "peterKRten": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PETER KÜRTEN",
    note: "Terpidana sembilan pembunuhan Düsseldorf yang dieksekusi penggal 1931.",
    ready: true,
  },
  "mariaBudlik": {
    photo: { src: assetUrl(photo2), credit: "www.wikidata.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MARIA BUDLIK",
    note: "Korban selamat terakhir yang laporannya mengarah pada penangkapan Kürten 1930.",
    ready: true,
  },
  "dSseldorfJerman": {
    photo: { src: assetUrl(photo3), credit: "de.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DÜSSELDORF, JERMAN",
    note: "Kota tempat rangkaian pembunuhan 1929–30 menggemparkan Republik Weimar.",
    ready: true,
  },
  "vonis1931": {
    photo: { src: assetUrl(photo4), credit: "de.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 1931",
    note: "Putusan pengadilan Jerman atas sembilan pembunuhan Kürten.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "peterKRten",
  "bab-1": "mariaBudlik",
  "bab-2": "dSseldorfJerman",
  "bab-3": "vonis1931",
  "bab-4": "peterKRten",
  "vonis": "mariaBudlik",
  "sesudahnya": "dSseldorfJerman"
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
