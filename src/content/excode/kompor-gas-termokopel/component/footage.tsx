import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/termokopel-kompor-gas.jpg";
import photo2 from "../assets/photos/katup-pengaman-gas.jpg";
import photo3 from "../assets/photos/dapur-rumah-pengguna-gas.webp";
import photo4 from "../assets/photos/efek-seebeck-termokopel.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "termokopelKomporGas": {
    photo: { src: assetUrl(photo1), credit: "www.plcacademy.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERMOKOPEL KOMPOR GAS",
    note: "Sensor dwilogam penghasil milivolt dari panas api pilot yang menahan katup gas kompor tetap terbuka.",
    ready: true,
  },
  "katupPengamanGas": {
    photo: { src: assetUrl(photo2), credit: "www.gnalibocia.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATUP PENGAMAN GAS",
    note: "Katup pegas yang menutup otomatis saat listrik termokopel memudar karena api padam tak sengaja.",
    ready: true,
  },
  "dapurRumahPenggunaGas": {
    photo: { src: assetUrl(photo3), credit: "fusicompany.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR RUMAH PENGGUNA GAS",
    note: "Tempat termokopel menjaga setiap tungku kompor dari kebocoran gas saat api tiba-tiba padam.",
    ready: true,
  },
  "efekSeebeckTermokopel": {
    photo: { src: assetUrl(photo4), credit: "www.tech-faq.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EFEK SEEBECK TERMOKOPEL",
    note: "Prinsip tegangan listrik dari perbedaan suhu dua logam yang menjadi dasar penjaga api kompor gas.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "termokopelKomporGas",
  "bab-1": "katupPengamanGas",
  "bab-2": "dapurRumahPenggunaGas",
  "bab-3": "efekSeebeckTermokopel",
  "bab-4": "termokopelKomporGas",
  "vonis": "katupPengamanGas",
  "sesudahnya": "dapurRumahPenggunaGas"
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
