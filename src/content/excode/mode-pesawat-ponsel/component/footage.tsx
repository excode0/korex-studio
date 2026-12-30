import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pemancar-ponsel-aktif.jpg";
import photo2 from "../assets/photos/sistem-navigasi-pesawat.jpg";
import photo3 from "../assets/photos/kabin-pesawat.jpg";
import photo4 from "../assets/photos/pengumuman-awak-kabin.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pemancarPonselAktif": {
    photo: { src: assetUrl(photo1), credit: "www.forbes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PEMANCAR PONSEL AKTIF",
    note: "Radio seluler, WiFi, dan Bluetooth yang memancar terus-menerus saat ponsel menyala normal.",
    ready: true,
  },
  "sistemNavigasiPesawat": {
    photo: { src: assetUrl(photo2), credit: "www.airpowerinc.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SISTEM NAVIGASI PESAWAT",
    note: "Peralatan kokpit yang dilindungi dari interferensi sinyal ponsel selama fase kritis penerbangan.",
    ready: true,
  },
  "kabinPesawat": {
    photo: { src: assetUrl(photo3), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KABIN PESAWAT",
    note: "Ruang terbatas tempat aturan mode pesawat ditegakkan awak dan regulator penerbangan.",
    ready: true,
  },
  "pengumumanAwakKabin": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUMUMAN AWAK KABIN",
    note: "Instruksi resmi pramugari yang mewajibkan mode pesawat pada fase lepas landas dan pendaratan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pemancarPonselAktif",
  "bab-1": "sistemNavigasiPesawat",
  "bab-2": "kabinPesawat",
  "bab-3": "pengumumanAwakKabin",
  "bab-4": "pemancarPonselAktif",
  "vonis": "sistemNavigasiPesawat",
  "sesudahnya": "kabinPesawat"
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
