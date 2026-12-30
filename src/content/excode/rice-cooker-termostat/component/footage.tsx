import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/strip-bimetal-rice-cooker.webp";
import photo2 from "../assets/photos/magnet-termal-dasar.jpg";
import photo3 from "../assets/photos/dapur-rumah-asia.jpg";
import photo4 from "../assets/photos/titik-didih-air-penanda-matang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "stripBimetalRiceCooker": {
    photo: { src: assetUrl(photo1), credit: "etopcontrol.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · STRIP BIMETAL RICE COOKER",
    note: "Strip logam dwilogam yang melengkung pada suhu titik didih terlampaui saat air habis terserap.",
    ready: true,
  },
  "magnetTermalDasar": {
    photo: { src: assetUrl(photo2), credit: "www.ebay.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAGNET TERMAL DASAR",
    note: "Magnet peka suhu dasar panci yang melepaskan sakelar pemanasan saat suhu melonjak pasca air habis.",
    ready: true,
  },
  "dapurRumahAsia": {
    photo: { src: assetUrl(photo3), credit: "www.homeawakening.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR RUMAH ASIA",
    note: "Tempat rice cooker berbasis bimetal memasak nasi keluarga setiap hari sepanjang tahun.",
    ready: true,
  },
  "titikDidihAirPenandaMatang": {
    photo: { src: assetUrl(photo4), credit: "www.lancoltesters.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TITIK DIDIH AIR PENANDA MATANG",
    note: "Prinsip fisika bahwa suhu dasar tetap 100 derajat selama air tersisa di dalam panci nasi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "stripBimetalRiceCooker",
  "bab-1": "magnetTermalDasar",
  "bab-2": "dapurRumahAsia",
  "bab-3": "titikDidihAirPenandaMatang",
  "bab-4": "stripBimetalRiceCooker",
  "vonis": "magnetTermalDasar",
  "sesudahnya": "dapurRumahAsia"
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
