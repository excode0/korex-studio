import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/termostat-bimetal-setrika.webp";
import photo2 from "../assets/photos/ruang-uap-setrika.png";
import photo3 from "../assets/photos/ruang-setrika-rumah.jpg";
import photo4 from "../assets/photos/lubang-sol-penyembur-uap.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "termostatBimetalSetrika": {
    photo: { src: assetUrl(photo1), credit: "jayeheater.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERMOSTAT BIMETAL SETRIKA",
    note: "Strip dwilogam pengatur siklus pemanas sol setrika yang menjaga suhu kerja stabil untuk semua kainnya.",
    ready: true,
  },
  "ruangUapSetrika": {
    photo: { src: assetUrl(photo2), credit: "usa.inquirer.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RUANG UAP SETRIKA",
    note: "Ruang panas internal tempat tetesan air menguap seketika menjadi steam penyembur kain kerutannya.",
    ready: true,
  },
  "ruangSetrikaRumah": {
    photo: { src: assetUrl(photo3), credit: "www.laundry-alternative.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG SETRIKA RUMAH",
    note: "Tempat setrika uap meluruskan kerutan pakaian keluarga setiap minggu dengan sol dan uapnya.",
    ready: true,
  },
  "lubangSolPenyemburUap": {
    photo: { src: assetUrl(photo4), credit: "scrubhub.org.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LUBANG SOL PENYEMBUR UAP",
    note: "Deretan lubang kecil di permukaan sol yang menyemburkan uap ke serat pakaian kerut di bawahnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "termostatBimetalSetrika",
  "bab-1": "ruangUapSetrika",
  "bab-2": "ruangSetrikaRumah",
  "bab-3": "lubangSolPenyemburUap",
  "bab-4": "termostatBimetalSetrika",
  "vonis": "ruangUapSetrika",
  "sesudahnya": "ruangSetrikaRumah"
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
