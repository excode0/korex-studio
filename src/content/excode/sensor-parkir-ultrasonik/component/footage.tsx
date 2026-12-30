import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/transduser-ultrasonik-parkir.jpg";
import photo2 from "../assets/photos/denyutan-40-kilohertz.jpg";
import photo3 from "../assets/photos/bumper-belakang-mobil.jpg";
import photo4 from "../assets/photos/waktu-tempuh-pantulan-suara.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "transduserUltrasonikParkir": {
    photo: { src: assetUrl(photo1), credit: "www.migatron.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TRANSDUSER ULTRASONIK PARKIR",
    note: "Pemancar penerima gelombang suara 40kHz di bemper mobil yang mengukur jarak objek dari pantulan denyutannya.",
    ready: true,
  },
  "denyutan40Kilohertz": {
    photo: { src: assetUrl(photo2), credit: "www.bjultrasonic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DENYUTAN 40 KILOHERTZ",
    note: "Gelombang suara tak terdengar yang dipancarkan sensor parkir memantul kembali dari objek di belakang mobil.",
    ready: true,
  },
  "bumperBelakangMobil": {
    photo: { src: assetUrl(photo3), credit: "dpperfumumcy.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BUMPER BELAKANG MOBIL",
    note: "Tempat sensor parkir ultrasonik tertanam mengukur jarak objek belakang mobil penggunanya saat mundur.",
    ready: true,
  },
  "waktuTempuhPantulanSuara": {
    photo: { src: assetUrl(photo4), credit: "mobygeek.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WAKTU TEMPUH PANTULAN SUARA",
    note: "Pengukuran bolak balik denyutan ultrasonik yang diubah sirkuit mobil menjadi jarak objek dalam sentimeternya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "transduserUltrasonikParkir",
  "bab-1": "denyutan40Kilohertz",
  "bab-2": "bumperBelakangMobil",
  "bab-3": "waktuTempuhPantulanSuara",
  "bab-4": "transduserUltrasonikParkir",
  "vonis": "denyutan40Kilohertz",
  "sesudahnya": "bumperBelakangMobil"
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
