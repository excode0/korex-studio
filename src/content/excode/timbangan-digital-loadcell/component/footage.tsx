import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/load-cell-timbangan-digital.png";
import photo2 from "../assets/photos/strain-gauge-resistif.png";
import photo3 from "../assets/photos/timbangan-dapur-dan-badan.png";
import photo4 from "../assets/photos/jembatan-wheatstone-timbangan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "loadCellTimbanganDigital": {
    photo: { src: assetUrl(photo1), credit: "www.realpars.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LOAD CELL TIMBANGAN DIGITAL",
    note: "Balok logam elastis timbangan yang melengkung mikroskopis oleh beban mengubah bacaan strain gaugenya menjadi berat.",
    ready: true,
  },
  "strainGaugeResistif": {
    photo: { src: assetUrl(photo2), credit: "electricalworkbook.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · STRAIN GAUGE RESISTIF",
    note: "Kawat ultra tipis di permukaan load cell yang resistansinya berubah mengikuti regangan lengkungan logamnya.",
    ready: true,
  },
  "timbanganDapurDanBadan": {
    photo: { src: assetUrl(photo3), credit: "www.scalesplus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TIMBANGAN DAPUR DAN BADAN",
    note: "Perangkat rumah yang strain gauge load cell-nya membaca berat makanan dan tubuh penggunanya setiap hari.",
    ready: true,
  },
  "jembatanWheatstoneTimbangan": {
    photo: { src: assetUrl(photo4), credit: "www.careers360.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JEMBATAN WHEATSTONE TIMBANGAN",
    note: "Rangkaian resistansi presisi pengubah mikro perubahan strain gauge menjadi sinyal berat yang dapat diukur sirkuitnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "loadCellTimbanganDigital",
  "bab-1": "strainGaugeResistif",
  "bab-2": "timbanganDapurDanBadan",
  "bab-3": "jembatanWheatstoneTimbangan",
  "bab-4": "loadCellTimbanganDigital",
  "vonis": "strainGaugeResistif",
  "sesudahnya": "timbanganDapurDanBadan"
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
