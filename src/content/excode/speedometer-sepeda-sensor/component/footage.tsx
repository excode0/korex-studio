import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sensor-reed-speedometer-sepeda.jpg";
import photo2 from "../assets/photos/magnet-jari-roda-sepeda.jpg";
import photo3 from "../assets/photos/setang-sepeda-pengendara.jpg";
import photo4 from "../assets/photos/kalibrasi-lingkar-roda-sepeda.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sensorReedSpeedometerSepeda": {
    photo: { src: assetUrl(photo1), credit: "docs.sunfounder.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SENSOR REED SPEEDOMETER SEPEDA",
    note: "Sakelar magnetik sensitif pada garpu depan yang menutup sesaat setiap kali magnet jari-jari roda melintasinya berputar.",
    ready: true,
  },
  "magnetJariRodaSepeda": {
    photo: { src: assetUrl(photo2), credit: "www.ebay.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAGNET JARI RODA SEPEDA",
    note: "Magnet kecil terpasang jari-jari roda depan yang melintasi sensor reed garpu setiap satu putaran penuh rodanya.",
    ready: true,
  },
  "setangSepedaPengendara": {
    photo: { src: assetUrl(photo3), credit: "bikecyclingreviews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SETANG SEPEDA PENGENDARA",
    note: "Komputer speedometer kecil di setang yang menerima pulsa sensor reed setiap putaran roda sepedanya berputar.",
    ready: true,
  },
  "kalibrasiLingkarRodaSepeda": {
    photo: { src: assetUrl(photo4), credit: "www.wheel-size.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KALIBRASI LINGKAR RODA SEPEDA",
    note: "Pengaturan keliling roda dalam milimeter pada speedometer yang menentukan akurasi kecepatan dan jarak kayuhannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sensorReedSpeedometerSepeda",
  "bab-1": "magnetJariRodaSepeda",
  "bab-2": "setangSepedaPengendara",
  "bab-3": "kalibrasiLingkarRodaSepeda",
  "bab-4": "sensorReedSpeedometerSepeda",
  "vonis": "magnetJariRodaSepeda",
  "sesudahnya": "setangSepedaPengendara"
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
