import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pompa-submersibel-galon-elektrik.png";
import photo2 from "../assets/photos/keran-dispenser-galon-elektrik.webp";
import photo3 from "../assets/photos/meja-dapur-galon-air-kemasan.jpg";
import photo4 from "../assets/photos/selang-intake-pompa-galon.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pompaSubmersibelGalonElektrik": {
    photo: { src: assetUrl(photo1), credit: "www.etalon.com.ua", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · POMPA SUBMERSIBEL GALON ELEKTRIK",
    note: "Pompa mini baterai yang dimasukkan ke mulut galon menghisap airnya naik melalui selang ke keran dispenser di atas galonnya.",
    ready: true,
  },
  "keranDispenserGalonElektrik": {
    photo: { src: assetUrl(photo2), credit: "water-dispensers.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KERAN DISPENSER GALON ELEKTRIK",
    note: "Keran plastik di atas galon dengan tombol pompa baterai yang mengalirkan air hisapan pompa naik memenuhi wadah penggunanya.",
    ready: true,
  },
  "mejaDapurGalonAirKemasan": {
    photo: { src: assetUrl(photo3), credit: "www.bigstockphoto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA DAPUR GALON AIR KEMASAN",
    note: "Tempat pompa galon elektrik baterainya mengisi gelas dan jeriken kecil dari galon kemasan besar di atas mejanya.",
    ready: true,
  },
  "selangIntakePompaGalon": {
    photo: { src: assetUrl(photo4), credit: "www.midlandchandlers.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SELANG INTAKE POMPA GALON",
    note: "Selang fleksibel penghisap yang ujungnya terendam di dalam air galon kemasan menghubungkannya ke pompa mininya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pompaSubmersibelGalonElektrik",
  "bab-1": "keranDispenserGalonElektrik",
  "bab-2": "mejaDapurGalonAirKemasan",
  "bab-3": "selangIntakePompaGalon",
  "bab-4": "pompaSubmersibelGalonElektrik",
  "vonis": "keranDispenserGalonElektrik",
  "sesudahnya": "mejaDapurGalonAirKemasan"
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
