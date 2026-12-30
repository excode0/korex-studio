import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/nanang-irawan-gimbal.jpg";
import photo2 from "../assets/photos/sandy-permana.jpg";
import photo3 from "../assets/photos/cibarusah-bekasi.jpg";
import photo4 from "../assets/photos/putusan-pn-cikarang.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "nanangIrawanGimbal": {
    photo: { src: assetUrl(photo1), credit: "www.idntimes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · NANANG IRAWAN (GIMBAL)",
    note: "Terpidana 12 tahun atas pembunuhan Sandy Permana di Cibarusah, Bekasi.",
    ready: true,
  },
  "sandyPermana": {
    photo: { src: assetUrl(photo2), credit: "lifestyle.sindonews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SANDY PERMANA",
    note: "Aktor sinetron Mak Lampir yang tewas pada 12 Januari 2025 di Cibarusah.",
    ready: true,
  },
  "cibarusahBekasi": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · CIBARUSAH, BEKASI",
    note: "Lokasi tempat peristiwa 12 Januari 2025 dan persidangan di PN Cikarang.",
    ready: true,
  },
  "putusanPnCikarang": {
    photo: { src: assetUrl(photo4), credit: "priangantimurnews.pikiran-rakyat.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PUTUSAN PN CIKARANG",
    note: "Vonis 12 tahun dan restitusi Rp269.706.000 yang dibacakan 21 November 2025.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "nanangIrawanGimbal",
  "bab-1": "sandyPermana",
  "bab-2": "cibarusahBekasi",
  "bab-3": "putusanPnCikarang",
  "bab-4": "nanangIrawanGimbal",
  "vonis": "sandyPermana",
  "sesudahnya": "cibarusahBekasi"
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
