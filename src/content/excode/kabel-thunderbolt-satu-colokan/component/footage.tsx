import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/konektor-usb-c-thunderbolt.jpg";
import photo2 from "../assets/photos/kabel-thunderbolt-bersertifikat.jpg";
import photo3 from "../assets/photos/laptop-docking-meja-kerja.jpg";
import photo4 from "../assets/photos/tunnel-pcie-thunderbolt.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "konektorUsbCThunderbolt": {
    photo: { src: assetUrl(photo1), credit: "ru.ruwiki.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONEKTOR USB-C THUNDERBOLT",
    note: "Colokan simetris bolak-balik yang menyatukan daya, data berkecepatan tinggi, dan sinyal video dalam satu kabel penggunanya.",
    ready: true,
  },
  "kabelThunderboltBersertifikat": {
    photo: { src: assetUrl(photo2), credit: "www.thunderbolttechnology.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KABEL THUNDERBOLT BERSERTIFIKAT",
    note: "Kabel berchip elektronik yang menegosiasikan kecepatan data dan daya aman dengan kedua perangkat ujungnya yang terhubung.",
    ready: true,
  },
  "laptopDockingMejaKerja": {
    photo: { src: assetUrl(photo3), credit: "www.startech.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAPTOP DOCKING MEJA KERJA",
    note: "Komputer jinjing yang satu colokan Thunderbolt-nya menghubungkan monitor keyboard dan dayanya secara serentak di mejanya.",
    ready: true,
  },
  "tunnelPcieThunderbolt": {
    photo: { src: assetUrl(photo4), credit: "www.startech.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TUNNEL PCIE THUNDERBOLT",
    note: "Terowongan data periferal berkecepatan tinggi di dalam Thunderbolt yang membawa sinyal kartu eksternal dan penyimpanannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "konektorUsbCThunderbolt",
  "bab-1": "kabelThunderboltBersertifikat",
  "bab-2": "laptopDockingMejaKerja",
  "bab-3": "tunnelPcieThunderbolt",
  "bab-4": "konektorUsbCThunderbolt",
  "vonis": "kabelThunderboltBersertifikat",
  "sesudahnya": "laptopDockingMejaKerja"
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
