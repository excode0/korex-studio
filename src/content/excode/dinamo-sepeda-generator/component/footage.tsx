import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/magnet-dinamo-hub-sepeda.jpg";
import photo2 from "../assets/photos/kumparan-kawat-dinamo.jpg";
import photo3 from "../assets/photos/sepeda-malam-hari-pengguna.jpg";
import photo4 from "../assets/photos/hukum-induksi-faraday.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "magnetDinamoHubSepeda": {
    photo: { src: assetUrl(photo1), credit: "www.bikes4sale.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAGNET DINAMO HUB SEPEDA",
    note: "Magnet permanen berputar di hub roda yang menginduksi arus kumparan kawat tembaga generator sepeda penggunanya.",
    ready: true,
  },
  "kumparanKawatDinamo": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMPARAN KAWAT DINAMO",
    note: "Lilitan kawat tembaga yang dilalui medan magnet berputar menghasilkan arus listrik lampu sepedanya langsung.",
    ready: true,
  },
  "sepedaMalamHariPengguna": {
    photo: { src: assetUrl(photo3), credit: "pxhere.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SEPEDA MALAM HARI PENGGUNA",
    note: "Kendaraan dua roda yang lampunya menyala dari kayuhan kaki pengendara malamnya sendiri tanpa baterai.",
    ready: true,
  },
  "hukumInduksiFaraday": {
    photo: { src: assetUrl(photo4), credit: "www.unfinishedman.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUKUM INDUKSI FARADAY",
    note: "Prinsip arus listrik dari perubahan medan magnet kumparan yang menjadi dasar seluruh dinamo sepeda modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "magnetDinamoHubSepeda",
  "bab-1": "kumparanKawatDinamo",
  "bab-2": "sepedaMalamHariPengguna",
  "bab-3": "hukumInduksiFaraday",
  "bab-4": "magnetDinamoHubSepeda",
  "vonis": "kumparanKawatDinamo",
  "sesudahnya": "sepedaMalamHariPengguna"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
