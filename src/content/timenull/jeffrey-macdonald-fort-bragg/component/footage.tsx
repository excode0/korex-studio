import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jeffrey-r-macdonald.jpg";
import photo2 from "../assets/photos/colette-macdonald.jpg";
import photo3 from "../assets/photos/fort-bragg-carolina-utara.jpg";
import photo4 from "../assets/photos/vonis-tiga-pembunuhan-1979.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jeffreyRMacdonald": {
    photo: { src: assetUrl(photo1), credit: "www.crimerocket.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JEFFREY R. MACDONALD",
    note: "Dokter militer terpidana tiga pembunuhan keluarga Fort Bragg 1970 yang menjalani seumur hidup federal.",
    ready: true,
  },
  "coletteMacdonald": {
    photo: { src: assetUrl(photo2), credit: "www.dailymail.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · COLETTE MACDONALD",
    note: "Istri MacDonald korban pembunuhan Fort Bragg 17 Februari 1970 bersama dua putrinya yang menjadi dakwaan vonisnya.",
    ready: true,
  },
  "fortBraggCarolinaUtara": {
    photo: { src: assetUrl(photo3), credit: "www.landsat.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FORT BRAGG, CAROLINA UTARA",
    note: "Pangkalan militer tempat istri dan dua putri MacDonald ditemukan tewas di rumah dinas keluarga pada 1970.",
    ready: true,
  },
  "vonisTigaPembunuhan1979": {
    photo: { src: assetUrl(photo4), credit: "mylifeofcrime.wordpress.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS TIGA PEMBUNUHAN 1979",
    note: "Putusan pengadilan federal atas tiga dakwaan MacDonald dengan seumur hidup berurutan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jeffreyRMacdonald",
  "bab-1": "coletteMacdonald",
  "bab-2": "fortBraggCarolinaUtara",
  "bab-3": "vonisTigaPembunuhan1979",
  "bab-4": "jeffreyRMacdonald",
  "vonis": "coletteMacdonald",
  "sesudahnya": "fortBraggCarolinaUtara"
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
