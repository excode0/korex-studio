import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/alex-beo-kelabu-afrika.png";
import photo2 from "../assets/photos/irene-pepperberg-ilmuwan.jpg";
import photo3 from "../assets/photos/universitas-arizona-brandeis.jpg";
import photo4 from "../assets/photos/penelitian-pepperberg-alex.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "alexBeoKelabuAfrika": {
    photo: { src: assetUrl(photo1), credit: "wondergressive.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ALEX BEO KELABU AFRIKA",
    note: "Beo kelabu subjek Pepperberg belajar seratus kata dengan pemahaman konsep warna bentuk jumlahnya yang diuji sains terkontrol.",
    ready: true,
  },
  "irenePepperbergIlmuwan": {
    photo: { src: assetUrl(photo2), credit: "www.fruugo.us", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · IRENE PEPPERBERG ILMUWAN",
    note: "Peneliti kognisi hewan yang mengajarkan dan menguji seratus kata pemahaman konsep Alex selama tiga dekade penelitiannya.",
    ready: true,
  },
  "universitasArizonaBrandeis": {
    photo: { src: assetUrl(photo3), credit: "www.brandeis.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UNIVERSITAS ARIZONA BRANDEIS",
    note: "Laboratorium-laboratorium tempat Alex belajar dan diuji pemahaman konsep katanya selama tiga dekade penelitian Pepperbergnya itu.",
    ready: true,
  },
  "penelitianPepperbergAlex": {
    photo: { src: assetUrl(photo4), credit: "www.hup.harvard.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENELITIAN PEPPERBERG ALEX",
    note: "Publikasi kognisi hewan atas seratus kata pemahaman konsep beo kelabu Alex yang diuji eksperimen terkontrolnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "alexBeoKelabuAfrika",
  "bab-1": "irenePepperbergIlmuwan",
  "bab-2": "universitasArizonaBrandeis",
  "bab-3": "penelitianPepperbergAlex",
  "bab-4": "alexBeoKelabuAfrika",
  "vonis": "irenePepperbergIlmuwan",
  "sesudahnya": "universitasArizonaBrandeis"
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
