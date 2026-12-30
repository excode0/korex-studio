import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/snowball-kakatua.jpg";
import photo2 from "../assets/photos/irama-musik-diketuk.png";
import photo3 from "../assets/photos/rumah-peliharaan-amerika-serikat.jpg";
import photo4 from "../assets/photos/penelitian-snowball-2009.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "snowballKakatua": {
    photo: { src: assetUrl(photo1), credit: "www.dailymail.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SNOWBALL KAKATUA",
    note: "Kakatua jambul kuning penari viral yang menari selaras ketukan musik dengan gerakan bervariasinya.",
    ready: true,
  },
  "iramaMusikDiketuk": {
    photo: { src: assetUrl(photo2), credit: "www.nature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · IRAMA MUSIK DIKETUK",
    note: "Ketukan lagu yang diikuti kepala dan badan kakatua secara sinkron berulang-ulang spontan.",
    ready: true,
  },
  "rumahPeliharaanAmerikaSerikat": {
    photo: { src: assetUrl(photo3), credit: "www.jamesedition.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUMAH PELIHARAAN AMERIKA SERIKAT",
    note: "Tempat Snowball pertama kali direkam menari mengikuti musik pemiliknya pada 2009.",
    ready: true,
  },
  "penelitianSnowball2009": {
    photo: { src: assetUrl(photo4), credit: "sites.duke.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENELITIAN SNOWBALL 2009",
    note: "Publikasi perilaku hewan yang menganalisis sinkronisasi dan variasi tarian Snowball secara ilmiah.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "snowballKakatua",
  "bab-1": "iramaMusikDiketuk",
  "bab-2": "rumahPeliharaanAmerikaSerikat",
  "bab-3": "penelitianSnowball2009",
  "bab-4": "snowballKakatua",
  "vonis": "iramaMusikDiketuk",
  "sesudahnya": "rumahPeliharaanAmerikaSerikat"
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
