import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jantung-jerapah-raksasa.jpg";
import photo2 from "../assets/photos/katup-vena-kaki-jerapah.jpg";
import photo3 from "../assets/photos/sabana-afrika.jpg";
import photo4 from "../assets/photos/pengukuran-tekanan-jerapah.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jantungJerapahRaksasa": {
    photo: { src: assetUrl(photo1), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JANTUNG JERAPAH RAKSASA",
    note: "Jantung terberat mamalia darat yang memompa darah bertekanan tertinggi ke otak dua meter di atasnya.",
    ready: true,
  },
  "katupVenaKakiJerapah": {
    photo: { src: assetUrl(photo2), credit: "www.nczoo.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATUP VENA KAKI JERAPAH",
    note: "Katup-katup pembuluh yang mencegah darah mengalir balik menuruni kaki panjang jerapah.",
    ready: true,
  },
  "sabanaAfrika": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SABANA AFRIKA",
    note: "Habitat tempat jerapah menjangkau daun tertinggi dengan leher dan jantung raksasanya.",
    ready: true,
  },
  "pengukuranTekananJerapah": {
    photo: { src: assetUrl(photo4), credit: "knowablemagazine.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN TEKANAN JERAPAH",
    note: "Studi fisiologi yang mengukur tekanan darah arteri jerapah dalam berbagai posisi kepala.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jantungJerapahRaksasa",
  "bab-1": "katupVenaKakiJerapah",
  "bab-2": "sabanaAfrika",
  "bab-3": "pengukuranTekananJerapah",
  "bab-4": "jantungJerapahRaksasa",
  "vonis": "katupVenaKakiJerapah",
  "sesudahnya": "sabanaAfrika"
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
