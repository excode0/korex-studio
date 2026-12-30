import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ujung-besi-solder-listrik.jpg";
import photo2 from "../assets/photos/timah-paduan-sambungan.webp";
import photo3 from "../assets/photos/meja-kerja-elektronik-teknisi-hobi.jpg";
import photo4 from "../assets/photos/pembasahan-timah-sambungan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "ujungBesiSolderListrik": {
    photo: { src: assetUrl(photo1), credit: "www.instructables.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · UJUNG BESI SOLDER LISTRIK",
    note: "Ujung tembaga solder yang dipanaskan elemen internalnya hingga beberapa ratus derajat melelehkan timah sambungan sirkuit elektronik penggunanya.",
    ready: true,
  },
  "timahPaduanSambungan": {
    photo: { src: assetUrl(photo2), credit: "zhongshi-soldering.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TIMAH PADUAN SAMBUNGAN",
    note: "Paduan timah-timah meleleh yang membasahi kontak komponen dan membeku mengkristal membentuk sambungan permanen sirkuitnya.",
    ready: true,
  },
  "mejaKerjaElektronikTeknisiHobi": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA KERJA ELEKTRONIK TEKNISI HOBI",
    note: "Tempat ujung solder panas melelehkan timah menyambung komponen sirkuit elektronik penggunanya setiap hari kerjanya.",
    ready: true,
  },
  "pembasahanTimahSambungan": {
    photo: { src: assetUrl(photo4), credit: "www.raypcb.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PEMBASAHAN TIMAH SAMBUNGAN",
    note: "Aliran kapiler timah cair membasahi permukaan kontak logam sebelum membeku membentuk sambungan permanen listriknya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "ujungBesiSolderListrik",
  "bab-1": "timahPaduanSambungan",
  "bab-2": "mejaKerjaElektronikTeknisiHobi",
  "bab-3": "pembasahanTimahSambungan",
  "bab-4": "ujungBesiSolderListrik",
  "vonis": "timahPaduanSambungan",
  "sesudahnya": "mejaKerjaElektronikTeknisiHobi"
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
