import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/chip-rfid-pasif.jpg";
import photo2 from "../assets/photos/infrastruktur-pkd-icao.jpg";
import photo3 from "../assets/photos/pos-pemeriksaan-imigrasi.webp";
import photo4 from "../assets/photos/dokumen-icao-9303.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "chipRfidPasif": {
    photo: { src: assetUrl(photo1), credit: "www.us-passport-service-guide.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHIP RFID PASIF",
    note: "Chip tanpa baterai di sampul paspor yang aktif oleh medan magnet pembaca jarak dekat.",
    ready: true,
  },
  "infrastrukturPkdIcao": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INFRASTRUKTUR PKD ICAO",
    note: "Sistem pertukaran sertifikat antarnegara untuk memverifikasi tanda tangan chip paspor.",
    ready: true,
  },
  "posPemeriksaanImigrasi": {
    photo: { src: assetUrl(photo3), credit: "nclawyersforyou.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · POS PEMERIKSAAN IMIGRASI",
    note: "Tempat chip paspor dibaca dan tanda tangan digitalnya diverifikasi petugas.",
    ready: true,
  },
  "dokumenIcao9303": {
    photo: { src: assetUrl(photo4), credit: "studylib.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DOKUMEN ICAO 9303",
    note: "Spesifikasi internasional dokumen perjalanan terbaca mesin termasuk e-passport.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "chipRfidPasif",
  "bab-1": "infrastrukturPkdIcao",
  "bab-2": "posPemeriksaanImigrasi",
  "bab-3": "dokumenIcao9303",
  "bab-4": "chipRfidPasif",
  "vonis": "infrastrukturPkdIcao",
  "sesudahnya": "posPemeriksaanImigrasi"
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
