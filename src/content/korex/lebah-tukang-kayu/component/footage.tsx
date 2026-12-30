import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lebah-tukang-kayu-soliter.png";
import photo2 from "../assets/photos/galeri-kayu-lebah-tukang-kayu.jpg";
import photo3 from "../assets/photos/kayu-mati-global.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lebahTukangKayuSoliter": {
    photo: { src: assetUrl(photo1), credit: "www.environmentalpestcontrol.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEBAH TUKANG KAYU SOLITER",
    note: "Lebah besar soliter penggali kayu mati yang betinanya menggali galeri sarang telurnya sendiri dengan mandibula kuatnya.",
    ready: true,
  },
  "galeriKayuLebahTukangKayu": {
    photo: { src: assetUrl(photo2), credit: "", license: "", position: "center 18%" },
    label: "TOKOH · GALERI KAYU LEBAH TUKANG KAYU",
    note: "Terowongan larva galeri yang digali betina lebah tukang kayu pada kayu mati untuk menyimpan telur dan perbekalan larvanya.",
    ready: true,
  },
  "kayuMatiGlobal": {
    photo: { src: assetUrl(photo3), credit: "pxhere.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAYU MATI GLOBAL",
    note: "Kayu mati dan batang pohon lapuk tempat lebah tukang kayu menggali galeri sarang soliternya di seluruh dunia.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lebahTukangKayuSoliter",
  "bab-1": "galeriKayuLebahTukangKayu",
  "bab-2": "kayuMatiGlobal",
  "bab-3": "lebahTukangKayuSoliter",
  "bab-4": "galeriKayuLebahTukangKayu",
  "vonis": "kayuMatiGlobal",
  "sesudahnya": "lebahTukangKayuSoliter"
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
