import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sergey-tkach.jpg";
import photo2 from "../assets/photos/korban-perempuan-dan-anak.jpg";
import photo3 from "../assets/photos/dnipropetrovsk-ukraina.jpg";
import photo4 from "../assets/photos/vonis-36-dakwaan-2008.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sergeyTkach": {
    photo: { src: assetUrl(photo1), credit: "lenta.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERGEY TKACH",
    note: "Penyidik polisi Ukraina terpidana 36 pembunuhan yang menjalani seumur hidup.",
    ready: true,
  },
  "korbanPerempuanDanAnak": {
    photo: { src: assetUrl(photo2), credit: "biographe.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN PEREMPUAN DAN ANAK",
    note: "Perempuan dan anak-anak korban Tkach di Dnipropetrovsk antara 1980 dan 2005.",
    ready: true,
  },
  "dnipropetrovskUkraina": {
    photo: { src: assetUrl(photo3), credit: "id.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DNIPROPETROVSK, UKRAINA",
    note: "Wilayah tempat Tkach memburu korbannya sambil menyelidiki kasus sebagian korbannya sendiri.",
    ready: true,
  },
  "vonis36Dakwaan2008": {
    photo: { src: assetUrl(photo4), credit: "biographs.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 36 DAKWAAN 2008",
    note: "Putusan pengadilan Ukraina atas tiga puluh enam pembunuhan Tkach.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sergeyTkach",
  "bab-1": "korbanPerempuanDanAnak",
  "bab-2": "dnipropetrovskUkraina",
  "bab-3": "vonis36Dakwaan2008",
  "bab-4": "sergeyTkach",
  "vonis": "korbanPerempuanDanAnak",
  "sesudahnya": "dnipropetrovskUkraina"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
