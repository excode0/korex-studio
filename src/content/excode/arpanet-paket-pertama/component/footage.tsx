import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/node-pertama-arpanet.png";
import photo2 from "../assets/photos/percobaan-lo-1969.jpg";
import photo3 from "../assets/photos/kampus-california-dan-utah.jpg";
import photo4 from "../assets/photos/packet-switching.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "nodePertamaArpanet": {
    photo: { src: assetUrl(photo1), credit: "habr.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · NODE PERTAMA ARPANET",
    note: "Empat komputer universitas yang terhubung pada akhir 1969.",
    ready: true,
  },
  "percobaanLo1969": {
    photo: { src: assetUrl(photo2), credit: "pikabu.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PERCOBAAN ‘LO’ 1969",
    note: "Dua huruf pertama kata LOGIN sebelum sistem penerima crash.",
    ready: true,
  },
  "kampusCaliforniaDanUtah": {
    photo: { src: assetUrl(photo3), credit: "lenta.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAMPUS CALIFORNIA DAN UTAH",
    note: "Lokasi empat node pertama jaringan ARPANET.",
    ready: true,
  },
  "packetSwitching": {
    photo: { src: assetUrl(photo4), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PACKET SWITCHING",
    note: "Teknik memecah data menjadi paket-paket yang merambat bebas lalu disusun ulang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "nodePertamaArpanet",
  "bab-1": "percobaanLo1969",
  "bab-2": "kampusCaliforniaDanUtah",
  "bab-3": "packetSwitching",
  "bab-4": "nodePertamaArpanet",
  "vonis": "percobaanLo1969",
  "sesudahnya": "kampusCaliforniaDanUtah"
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
