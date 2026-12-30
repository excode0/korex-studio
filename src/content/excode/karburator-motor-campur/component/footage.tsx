import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/venturi-karburator-motor.jpg";
import photo2 from "../assets/photos/jarum-skep-karburator.jpg";
import photo3 from "../assets/photos/mesin-motor-karburator-klasik.jpg";
import photo4 from "../assets/photos/mangkuk-pelampung-karburator.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "venturiKarburatorMotor": {
    photo: { src: assetUrl(photo1), credit: "www.onallcylinders.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VENTURI KARBURATOR MOTOR",
    note: "Leher sempit karburator yang mempercepat udara masuk sehingga tekanannya turun menghisap bensin dari mangkuk pelampungnya.",
    ready: true,
  },
  "jarumSkepKarburator": {
    photo: { src: assetUrl(photo2), credit: "www.hobbytown.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JARUM SKEP KARBURATOR",
    note: "Jarum konis pengatur bukaan yang diangkat kabel gas pengendara mengatur jumlah campuran masuk mesin motornya.",
    ready: true,
  },
  "mesinMotorKarburatorKlasik": {
    photo: { src: assetUrl(photo3), credit: "bikesguides.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MESIN MOTOR KARBURATOR KLASIK",
    note: "Sepeda motor karburator yang campurannya diatur venturi dan jarum skepnya sepanjang perjalanan penggunanya.",
    ready: true,
  },
  "mangkukPelampungKarburator": {
    photo: { src: assetUrl(photo4), credit: "www.vocaracing.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MANGKUK PELAMPUNG KARBURATOR",
    note: "Reservoir bensin kecil di dasar karburator yang permukaan bensinnya diatur pelampung penutup jarum masuknya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "venturiKarburatorMotor",
  "bab-1": "jarumSkepKarburator",
  "bab-2": "mesinMotorKarburatorKlasik",
  "bab-3": "mangkukPelampungKarburator",
  "bab-4": "venturiKarburatorMotor",
  "vonis": "jarumSkepKarburator",
  "sesudahnya": "mesinMotorKarburatorKlasik"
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
