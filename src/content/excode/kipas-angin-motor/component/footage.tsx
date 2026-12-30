import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/motor-induksi-kipas.jpg";
import photo2 from "../assets/photos/rotor-kipas-angin.jpg";
import photo3 from "../assets/photos/ruang-tidur-tropis.jpg";
import photo4 from "../assets/photos/kapasitor-start-kipas.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "motorInduksiKipas": {
    photo: { src: assetUrl(photo1), credit: "engineeringlearn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MOTOR INDUKSI KIPAS",
    note: "Motor arus bolak-balik tanpa sikat yang medan magnet berputarnya menyeret rotor kipas berputar.",
    ready: true,
  },
  "rotorKipasAngin": {
    photo: { src: assetUrl(photo2), credit: "sy-motor.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ROTOR KIPAS ANGIN",
    note: "Bagian berputar motor yang diseret medan stator dan menggerakkan baling-baling pendingin ruangan.",
    ready: true,
  },
  "ruangTidurTropis": {
    photo: { src: assetUrl(photo3), credit: "in.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG TIDUR TROPIS",
    note: "Tempat kipas induksi menggerakkan udara malam sepanjang musim panas di rumah-rumah tropis.",
    ready: true,
  },
  "kapasitorStartKipas": {
    photo: { src: assetUrl(photo4), credit: "www.caretxdigital.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAPASITOR START KIPAS",
    note: "Komponen pemberi beda fase awal yang membantu motor kipas mulai berputar dari keadaan diam.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "motorInduksiKipas",
  "bab-1": "rotorKipasAngin",
  "bab-2": "ruangTidurTropis",
  "bab-3": "kapasitorStartKipas",
  "bab-4": "motorInduksiKipas",
  "vonis": "rotorKipasAngin",
  "sesudahnya": "ruangTidurTropis"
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
