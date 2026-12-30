import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/penguin-gentoo-cepat.jpg";
import photo2 from "../assets/photos/sayap-sirip-pendorong.jpg";
import photo3 from "../assets/photos/perairan-antarktika-sub-antarktika.jpg";
import photo4 from "../assets/photos/pengukuran-kecepatan-renang-gentoo.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "penguinGentooCepat": {
    photo: { src: assetUrl(photo1), credit: "www.diy.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGUIN GENTOO CEPAT",
    note: "Penguin berparuh oranye tercepat berenang hingga 36 kilometer per jam di perairan dingin selatan.",
    ready: true,
  },
  "sayapSiripPendorong": {
    photo: { src: assetUrl(photo2), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SAYAP SIRIP PENDORONG",
    note: "Sayap kaku pendek gentoo yang bekerja sebagai sirip pendorong kuat mengejar mangsa akuatiknya.",
    ready: true,
  },
  "perairanAntarktikaSubAntarktika": {
    photo: { src: assetUrl(photo3), credit: "www.greenpeace.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERAIRAN ANTARKTIKA SUB-ANTARKTIKA",
    note: "Lautan dingin selatan tempat penguin gentoo mengejar ikan dengan kecepatan renang rekornya.",
    ready: true,
  },
  "pengukuranKecepatanRenangGentoo": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN KECEPATAN RENANG GENTOO",
    note: "Data lapangan berdasar penandaan yang mencatat kecepatan gentoo hingga sekitar 36 kilometer per jam.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "penguinGentooCepat",
  "bab-1": "sayapSiripPendorong",
  "bab-2": "perairanAntarktikaSubAntarktika",
  "bab-3": "pengukuranKecepatanRenangGentoo",
  "bab-4": "penguinGentooCepat",
  "vonis": "sayapSiripPendorong",
  "sesudahnya": "perairanAntarktikaSubAntarktika"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
