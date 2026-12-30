import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/repeater-wifi-jembatan-sinyal.jpg";
import photo2 from "../assets/photos/zona-mati-sinyal-rumah.jpg";
import photo3 from "../assets/photos/rumah-bertingkat-pengguna-wifi.jpg";
import photo4 from "../assets/photos/titik-tengah-penempatan-repeater.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "repeaterWifiJembatanSinyal": {
    photo: { src: assetUrl(photo1), credit: "aliexpress.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · REPEATER WIFI JEMBATAN SINYAL",
    note: "Perangkat penguat nirkabel yang menerima sinyal router utama memancarkannya ulang dengan dayanya sendiri ke zona mati rumah penggunanya.",
    ready: true,
  },
  "zonaMatiSinyalRumah": {
    photo: { src: assetUrl(photo2), credit: "www.teknogadyet.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ZONA MATI SINYAL RUMAH",
    note: "Sudut-sudut rumah yang sinyal WiFi router utamanya tidak terjangkau atau sangat lemah bagi perangkat penggunanya di sana.",
    ready: true,
  },
  "rumahBertingkatPenggunaWifi": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUMAH BERTINGKAT PENGGUNA WIFI",
    note: "Rumah-rumah tempat repeater WiFi-nya menjembatani sinyal router utama ke lantai dan sudut jauh yang mati sinyalnya.",
    ready: true,
  },
  "titikTengahPenempatanRepeater": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TITIK TENGAH PENEMPATAN REPEATER",
    note: "Posisi optimal repeater di antara router dan zona mati yang sinyalnya masih kuat diterima dan dipancarkan ulangnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "repeaterWifiJembatanSinyal",
  "bab-1": "zonaMatiSinyalRumah",
  "bab-2": "rumahBertingkatPenggunaWifi",
  "bab-3": "titikTengahPenempatanRepeater",
  "bab-4": "repeaterWifiJembatanSinyal",
  "vonis": "zonaMatiSinyalRumah",
  "sesudahnya": "rumahBertingkatPenggunaWifi"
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
