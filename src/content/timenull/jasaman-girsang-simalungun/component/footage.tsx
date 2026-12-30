import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jasaman-girsang.jpg";
import photo2 from "../assets/photos/ruslan-girsang.jpg";
import photo3 from "../assets/photos/nagori-mardinding-simalungun.jpg";
import photo4 from "../assets/photos/putusan-pn-simalungun.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jasamanGirsang": {
    photo: { src: assetUrl(photo1), credit: "", license: "", position: "center 18%" },
    label: "TOKOH · JASAMAN GIRSANG",
    note: "Terpidana 20 tahun atas pembunuhan abang kandungnya di Simalungun.",
    ready: true,
  },
  "ruslanGirsang": {
    photo: { src: assetUrl(photo2), credit: "www.alolingsimalungun.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RUSLAN GIRSANG",
    note: "Abang kandung korban tertua keluarga yang tewas 23 April 2025.",
    ready: true,
  },
  "nagoriMardindingSimalungun": {
    photo: { src: assetUrl(photo3), credit: "commons.wikimedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · NAGORI MARDINDING, SIMALUNGUN",
    note: "Lokasi rumah korban dan sengketa tanah warisan tiga rante.",
    ready: true,
  },
  "putusanPnSimalungun": {
    photo: { src: assetUrl(photo4), credit: "www.detik.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PUTUSAN PN SIMALUNGUN",
    note: "Vonis 20 tahun penjara atas pembunuhan berencana Pasal 340 KUHP.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jasamanGirsang",
  "bab-1": "ruslanGirsang",
  "bab-2": "nagoriMardindingSimalungun",
  "bab-3": "putusanPnSimalungun",
  "bab-4": "jasamanGirsang",
  "vonis": "ruslanGirsang",
  "sesudahnya": "nagoriMardindingSimalungun"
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
