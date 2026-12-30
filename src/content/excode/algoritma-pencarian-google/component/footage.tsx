import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bot-perayap-mesin-pencari.png";
import photo2 from "../assets/photos/indeks-raksasa.png";
import photo3 from "../assets/photos/web-publik-global.jpg";
import photo4 from "../assets/photos/dokumen-cara-kerja-pencarian-google.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "botPerayapMesinPencari": {
    photo: { src: assetUrl(photo1), credit: "techcult.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BOT PERAYAP MESIN PENCARI",
    note: "Program otomatis yang mengikuti tautan antar halaman web untuk mengindeks isinya.",
    ready: true,
  },
  "indeksRaksasa": {
    photo: { src: assetUrl(photo2), credit: "www.doofinder.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INDEKS RAKSASA",
    note: "Basis data isi dan konteks miliaran halaman yang dicari dalam sepersekian detik.",
    ready: true,
  },
  "webPublikGlobal": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WEB PUBLIK GLOBAL",
    note: "Seluruh halaman yang dapat dirayapi bot dan menjadi bahan baku jawaban pencarian.",
    ready: true,
  },
  "dokumenCaraKerjaPencarianGoogle": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DOKUMEN CARA KERJA PENCARIAN GOOGLE",
    note: "Penjelasan resmi tiga tahap pencarian: perayapan, pengindeksan, penyajian.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "botPerayapMesinPencari",
  "bab-1": "indeksRaksasa",
  "bab-2": "webPublikGlobal",
  "bab-3": "dokumenCaraKerjaPencarianGoogle",
  "bab-4": "botPerayapMesinPencari",
  "vonis": "indeksRaksasa",
  "sesudahnya": "webPublikGlobal"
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
