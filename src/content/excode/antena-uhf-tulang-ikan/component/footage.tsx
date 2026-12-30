import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/elemen-penggerak-antena-yagi.jpg";
import photo2 from "../assets/photos/direktur-paralel-antena-televisi.png";
import photo3 from "../assets/photos/atap-rumah-penonton-tv.jpg";
import photo4 from "../assets/photos/resonansi-elemen-antena-yagi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "elemenPenggerakAntenaYagi": {
    photo: { src: assetUrl(photo1), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ELEMEN PENGGERAK ANTENA YAGI",
    note: "Batang tengah antena televisi yang terhubung kabel koaksial menangkap gelombang siaran UHF dari menara pemancar jauhnya.",
    ready: true,
  },
  "direkturParalelAntenaTelevisi": {
    photo: { src: assetUrl(photo2), credit: "lbbonline.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DIREKTUR PARALEL ANTENA TELEVISI",
    note: "Batang-batang paralel berjenjang memendek ke depan antena yang memfokuskan tangkapan arah gelombang siaran menara pemancarnya.",
    ready: true,
  },
  "atapRumahPenontonTv": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ATAP RUMAH PENONTON TV",
    note: "Tempat antena tulang ikan dipasang menghadap menara pemancar televisi terdekat di kota-kota penggunanya setiap hari.",
    ready: true,
  },
  "resonansiElemenAntenaYagi": {
    photo: { src: assetUrl(photo4), credit: "id.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RESONANSI ELEMEN ANTENA YAGI",
    note: "Prinsip panjang elemen setengah gelombang yang menangkap frekuensi siaran televisi UHF tertentu secara efisien di antenanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "elemenPenggerakAntenaYagi",
  "bab-1": "direkturParalelAntenaTelevisi",
  "bab-2": "atapRumahPenontonTv",
  "bab-3": "resonansiElemenAntenaYagi",
  "bab-4": "elemenPenggerakAntenaYagi",
  "vonis": "direkturParalelAntenaTelevisi",
  "sesudahnya": "atapRumahPenontonTv"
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
