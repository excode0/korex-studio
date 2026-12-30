import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tardigrade-kriptobiotik.jpg";
import photo2 from "../assets/photos/vakum-luar-angkasa-orbit.jpg";
import photo3 from "../assets/photos/lapisan-lumut-dan-air-mikro.jpg";
import photo4 from "../assets/photos/eksperimen-foton-tardigrade.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tardigradeKriptobiotik": {
    photo: { src: assetUrl(photo1), credit: "thetwinpost.wordpress.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TARDIGRADE KRIPTOBIOTIK",
    note: "Beruang air mikroskopis dalam keadaan kering tun yang bertahan bertahun-tahun tanpa metabolisme aktif sama sekali.",
    ready: true,
  },
  "vakumLuarAngkasaOrbit": {
    photo: { src: assetUrl(photo2), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VAKUM LUAR ANGKASA ORBIT",
    note: "Ruang hampa udara luar atmosfer tempat tardigrade kering diuji bertahan hidup pada eksperimen 2007.",
    ready: true,
  },
  "lapisanLumutDanAirMikro": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAPISAN LUMUT DAN AIR MIKRO",
    note: "Habitat mikro tempat tardigrade hidup dan mengering melindungi dirinya dari kekeringan lingkungannya.",
    ready: true,
  },
  "eksperimenFotonTardigrade": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN FOTON TARDIGRADE",
    note: "Misi luar angkasa Eropa yang memaparkan tardigrade kering ke vakum orbit rendah pada 2007 hingga 2008.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tardigradeKriptobiotik",
  "bab-1": "vakumLuarAngkasaOrbit",
  "bab-2": "lapisanLumutDanAirMikro",
  "bab-3": "eksperimenFotonTardigrade",
  "bab-4": "tardigradeKriptobiotik",
  "vonis": "vakumLuarAngkasaOrbit",
  "sesudahnya": "lapisanLumutDanAirMikro"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
