import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/magnetometer-ponsel.jpg";
import photo2 from "../assets/photos/distorsi-magnetik-lokal.jpg";
import photo3 from "../assets/photos/saku-pengguna-bergerak.png";
import photo4 from "../assets/photos/kalibrasi-gerakan-delapan.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "magnetometerPonsel": {
    photo: { src: assetUrl(photo1), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAGNETOMETER PONSEL",
    note: "Sensor tiga sumbu yang mengukur medan magnet Bumi untuk menentukan arah utara ponsel penggunanya.",
    ready: true,
  },
  "distorsiMagnetikLokal": {
    photo: { src: assetUrl(photo2), credit: "infim.ro", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DISTORSI MAGNETIK LOKAL",
    note: "Gangguan medan Bumi oleh logam dan magnet casing ponsel yang dikoreksi kalibrasi gerakan delapan.",
    ready: true,
  },
  "sakuPenggunaBergerak": {
    photo: { src: assetUrl(photo3), credit: "hackaday.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAKU PENGGUNA BERGERAK",
    note: "Tempat ponsel mengukur medan magnet sambil bergerak dan terkalibrasi berkala oleh penggunanya.",
    ready: true,
  },
  "kalibrasiGerakanDelapan": {
    photo: { src: assetUrl(photo4), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KALIBRASI GERAKAN DELAPAN",
    note: "Prosedur memutar ponsel berbentuk delapan yang diminta aplikasi peta untuk mengoreksi kompas digitalnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "magnetometerPonsel",
  "bab-1": "distorsiMagnetikLokal",
  "bab-2": "sakuPenggunaBergerak",
  "bab-3": "kalibrasiGerakanDelapan",
  "bab-4": "magnetometerPonsel",
  "vonis": "distorsiMagnetikLokal",
  "sesudahnya": "sakuPenggunaBergerak"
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
