import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kipas-exhaust-dapur.jpg";
import photo2 from "../assets/photos/saluran-ventilasi-luar.jpg";
import photo3 from "../assets/photos/dapur-rumah-masakan-harian.jpg";
import photo4 from "../assets/photos/kisi-hisap-exhaust-fan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kipasExhaustDapur": {
    photo: { src: assetUrl(photo1), credit: "kitchen.services", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KIPAS EXHAUST DAPUR",
    note: "Kipas listrik penghisap asap masakan dapur yang mendorong udara kotor keluar rumah melalui saluran ventilasi dindingnya.",
    ready: true,
  },
  "saluranVentilasiLuar": {
    photo: { src: assetUrl(photo2), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SALURAN VENTILASI LUAR",
    note: "Rangkaian pipa ventilasi yang mengalirkan udara kotor hisapan exhaust fan dapur keluar rumah ke udara bebas luarnya.",
    ready: true,
  },
  "dapurRumahMasakanHarian": {
    photo: { src: assetUrl(photo3), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR RUMAH MASAKAN HARIAN",
    note: "Ruang memasak tempat exhaust fan menghisap asap dan uap minyak masakan keluar rumah setiap hari penggunanya.",
    ready: true,
  },
  "kisiHisapExhaustFan": {
    photo: { src: assetUrl(photo4), credit: "retrorenovation.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KISI HISAP EXHAUST FAN",
    note: "Kisi-kisi depan kipas exhaust dapur tempat udara berasap masakan masuk terhisap ke baling-baling kipasnya di dalam salurannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kipasExhaustDapur",
  "bab-1": "saluranVentilasiLuar",
  "bab-2": "dapurRumahMasakanHarian",
  "bab-3": "kisiHisapExhaustFan",
  "bab-4": "kipasExhaustDapur",
  "vonis": "saluranVentilasiLuar",
  "sesudahnya": "dapurRumahMasakanHarian"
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
