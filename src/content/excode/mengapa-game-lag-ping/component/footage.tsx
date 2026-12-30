import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ping-latensi.png";
import photo2 from "../assets/photos/server-gim.jpg";
import photo3 from "../assets/photos/router-wifi-rumah.jpg";
import photo4 from "../assets/photos/pengukuran-ping-ms.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pingLatensi": {
    photo: { src: assetUrl(photo1), credit: "thecustomizewindows.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PING (LATENSI)",
    note: "Waktu tempuh pulang-pergi paket data ke server dalam milidetik.",
    ready: true,
  },
  "serverGim": {
    photo: { src: assetUrl(photo2), credit: "egcodclan.blogspot.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERVER GIM",
    note: "Komputer pusat yang mensimulasikan dunia bersama para pemain.",
    ready: true,
  },
  "routerWifiRumah": {
    photo: { src: assetUrl(photo3), credit: "www.pynetlabs.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ROUTER WIFI RUMAH",
    note: "Titik padat tempat paket gimmu antre sebelum ke internet.",
    ready: true,
  },
  "pengukuranPingMs": {
    photo: { src: assetUrl(photo4), credit: "www.ookla.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN PING MS",
    note: "Nilai waktu tempuh pulang-pergi yang ditampilkan utilitas jaringan dan gim.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pingLatensi",
  "bab-1": "serverGim",
  "bab-2": "routerWifiRumah",
  "bab-3": "pengukuranPingMs",
  "bab-4": "pingLatensi",
  "vonis": "serverGim",
  "sesudahnya": "routerWifiRumah"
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
