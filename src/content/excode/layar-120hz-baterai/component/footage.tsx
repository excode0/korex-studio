import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/panel-ltpo-adaptif.jpg";
import photo2 from "../assets/photos/refresh-60hz-standar.jpg";
import photo3 from "../assets/photos/ponsel-flagship-layar-besar.jpg";
import photo4 from "../assets/photos/pengukuran-refresh-adaptif.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "panelLtpoAdaptif": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PANEL LTPO ADAPTIF",
    note: "Layar yang dapat menurunkan refresh hingga 1Hz untuk gambar diam dan menaikkan ke 120Hz saat bergerak.",
    ready: true,
  },
  "refresh60hzStandar": {
    photo: { src: assetUrl(photo2), credit: "techterms.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · REFRESH 60HZ STANDAR",
    note: "Kecepatan gambar ulang konvensional yang dominan selama bertahun-tahun sebelum panel cepat datang.",
    ready: true,
  },
  "ponselFlagshipLayarBesar": {
    photo: { src: assetUrl(photo3), credit: "min.news", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PONSEL FLAGSHIP LAYAR BESAR",
    note: "Perangkat yang panel 120Hz-nya paling terasa manfaat dan beban dayanya bersamaan.",
    ready: true,
  },
  "pengukuranRefreshAdaptif": {
    photo: { src: assetUrl(photo4), credit: "goldenmargins.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN REFRESH ADAPTIF",
    note: "Sistem yang menaikkan dan menurunkan laju gambar panel sesuai isi layar yang ditampilkan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "panelLtpoAdaptif",
  "bab-1": "refresh60hzStandar",
  "bab-2": "ponselFlagshipLayarBesar",
  "bab-3": "pengukuranRefreshAdaptif",
  "bab-4": "panelLtpoAdaptif",
  "vonis": "refresh60hzStandar",
  "sesudahnya": "ponselFlagshipLayarBesar"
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
