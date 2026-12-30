import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/larva-kumbang-harimau.jpg";
import photo2 from "../assets/photos/perangkap-pitfall-kerucut.jpg";
import photo3 from "../assets/photos/tanah-berpasir-tropis-sedang.png";
import photo4 from "../assets/photos/perangkap-pitfall-larva.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "larvaKumbangHarimau": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LARVA KUMBANG HARIMAU",
    note: "Larva pemburu pasir kumbang harimau yang menggali perangkap kerucut dan menyambar mangsa terperosoknya dari dasar lubang.",
    ready: true,
  },
  "perangkapPitfallKerucut": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PERANGKAP PITFALL KERUCUT",
    note: "Lubang kerucut curam pasir gembur tempat larva harimau menunggu mangsa terperosok menuruni dinding licinnya.",
    ready: true,
  },
  "tanahBerpasirTropisSedang": {
    photo: { src: assetUrl(photo3), credit: "www.openaccessgovernment.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TANAH BERPASIR TROPIS SEDANG",
    note: "Habitat pasir kering tempat larva kumbang harimau menggali perangkap kerucut pemburunya di seluruh dunia.",
    ready: true,
  },
  "perangkapPitfallLarva": {
    photo: { src: assetUrl(photo4), credit: "jimmccormac.blogspot.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERANGKAP PITFALL LARVA",
    note: "Dokumentasi perilaku menggali dan menyambar mangsa larva kumbang harimau di tanah berpasir gemburnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "larvaKumbangHarimau",
  "bab-1": "perangkapPitfallKerucut",
  "bab-2": "tanahBerpasirTropisSedang",
  "bab-3": "perangkapPitfallLarva",
  "bab-4": "larvaKumbangHarimau",
  "vonis": "perangkapPitfallKerucut",
  "sesudahnya": "tanahBerpasirTropisSedang"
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
