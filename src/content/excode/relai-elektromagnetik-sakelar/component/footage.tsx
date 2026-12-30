import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumparan-relai-elektromagnetik.jpg";
import photo2 from "../assets/photos/armature-relai-bergerak.jpg";
import photo3 from "../assets/photos/panel-kontrol-industri-rumah.jpg";
import photo4 from "../assets/photos/isolasi-sirkuit-relai.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumparanRelaiElektromagnetik": {
    photo: { src: assetUrl(photo1), credit: "alramizequip.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMPARAN RELAI ELEKTROMAGNETIK",
    note: "Lilitan tembaga pemicu yang menjadi elektromagnet menarik armature sakelar kontak daya besarnya saat dialiri arus kecilnya.",
    ready: true,
  },
  "armatureRelaiBergerak": {
    photo: { src: assetUrl(photo2), credit: "www.tecisoft.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ARMATURE RELAI BERGERAK",
    note: "Bilah besi lunak penggerak kontak yang ditarik kumparan elektromagnetik relai menutup kontak daya besar sirkuit beban luarnya.",
    ready: true,
  },
  "panelKontrolIndustriRumah": {
    photo: { src: assetUrl(photo3), credit: "ie-corp.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANEL KONTROL INDUSTRI RUMAH",
    note: "Tempat relai mengendalikan motor dan lampu beban besarnya oleh sinyal kecil komputer kontrol penggunanya.",
    ready: true,
  },
  "isolasiSirkuitRelai": {
    photo: { src: assetUrl(photo4), credit: "raspberrypi.stackexchange.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ISOLASI SIRKUIT RELAI",
    note: "Pemisahan listrik total antara sirkuit kumparan kontrol kecil dan sirkuit kontak daya besar yang dikendalikannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumparanRelaiElektromagnetik",
  "bab-1": "armatureRelaiBergerak",
  "bab-2": "panelKontrolIndustriRumah",
  "bab-3": "isolasiSirkuitRelai",
  "bab-4": "kumparanRelaiElektromagnetik",
  "vonis": "armatureRelaiBergerak",
  "sesudahnya": "panelKontrolIndustriRumah"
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
