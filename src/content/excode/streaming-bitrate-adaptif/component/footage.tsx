import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pemutar-video-adaptif.png";
import photo2 from "../assets/photos/server-video-hls-dash.png";
import photo3 from "../assets/photos/internet-rumah.jpg";
import photo4 from "../assets/photos/manifest-playlist-hls-dash.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pemutarVideoAdaptif": {
    photo: { src: assetUrl(photo1), credit: "wiki2.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PEMUTAR VIDEO ADAPTIF",
    note: "Perangkat lunak pemutar yang mengukur throughput dan memilih tingkat kualitas potongan video berikutnya.",
    ready: true,
  },
  "serverVideoHlsDash": {
    photo: { src: assetUrl(photo2), credit: "www.keycdn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERVER VIDEO HLS/DASH",
    note: "Penyimpan potongan video multi-kualitas yang dikirim sesuai permintaan pemutar.",
    ready: true,
  },
  "internetRumah": {
    photo: { src: assetUrl(photo3), credit: "www.t3.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INTERNET RUMAH",
    note: "Jaringan yang kecepatan efektifnya berubah-ubah dan menjadi dasar keputusan adaptif pemutar.",
    ready: true,
  },
  "manifestPlaylistHlsDash": {
    photo: { src: assetUrl(photo4), credit: "www.servermania.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MANIFEST PLAYLIST HLS/DASH",
    note: "File indeks berisi daftar tingkat kualitas yang ditawarkan satu judul video.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pemutarVideoAdaptif",
  "bab-1": "serverVideoHlsDash",
  "bab-2": "internetRumah",
  "bab-3": "manifestPlaylistHlsDash",
  "bab-4": "pemutarVideoAdaptif",
  "vonis": "serverVideoHlsDash",
  "sesudahnya": "internetRumah"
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
