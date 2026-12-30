import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/cakram-kombinasi-internal.jpg";
import photo2 from "../assets/photos/belenggu-gembok-kombinasi.jpg";
import photo3 from "../assets/photos/loker-sekolah-dan-kantor.jpg";
import photo4 from "../assets/photos/posisi-reset-kombinasi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "cakramKombinasiInternal": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CAKRAM KOMBINASI INTERNAL",
    note: "Tiga cakram logam bertakik di dalam gembok yang takiknya harus sejajar pada sandi untuk membuka belenggunya.",
    ready: true,
  },
  "belengguGembokKombinasi": {
    photo: { src: assetUrl(photo2), credit: "gardeningbeyond.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BELENGGU GEMBOK KOMBINASI",
    note: "Borgol baja atas gembok yang terlepas bebas begitu kait internalnya jatuh ke alur takik sejajar sandinya.",
    ready: true,
  },
  "lokerSekolahDanKantor": {
    photo: { src: assetUrl(photo3), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LOKER SEKOLAH DAN KANTOR",
    note: "Tempat gembok kombinasi menjaga barang pribadi penggunanya dengan tiga angka sandinya yang rahasia.",
    ready: true,
  },
  "posisiResetKombinasi": {
    photo: { src: assetUrl(photo4), credit: "www.lockshop-warehouse.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · POSISI RESET KOMBINASI",
    note: "Posisi sudut belenggu khusus yang memungkinkan pengguna mengganti angka sandi gembok kombinasinya sendiri.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "cakramKombinasiInternal",
  "bab-1": "belengguGembokKombinasi",
  "bab-2": "lokerSekolahDanKantor",
  "bab-3": "posisiResetKombinasi",
  "bab-4": "cakramKombinasiInternal",
  "vonis": "belengguGembokKombinasi",
  "sesudahnya": "lokerSekolahDanKantor"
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
