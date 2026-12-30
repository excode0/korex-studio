import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumparan-tembaga-induksi.jpg";
import photo2 from "../assets/photos/panci-feromagnetik.webp";
import photo3 from "../assets/photos/dapur-modern-listrik.jpg";
import photo4 from "../assets/photos/arus-eddy-dasar-panci.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumparanTembagaInduksi": {
    photo: { src: assetUrl(photo1), credit: "www.frigidaire.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMPARAN TEMBAGA INDUKSI",
    note: "Kumparan tembaga datar di bawah kaca kompor penghasil medan magnet bolak-balik frekuensi tinggi untuk pancinya.",
    ready: true,
  },
  "panciFeromagnetik": {
    photo: { src: assetUrl(photo2), credit: "rocket.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PANCI FEROMAGNETIK",
    note: "Panci berdasar baja magnetik yang dasarnya diinduksi arus eddy hingga memanas menghasilkan kalor masaknya sendiri.",
    ready: true,
  },
  "dapurModernListrik": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR MODERN LISTRIK",
    note: "Tempat kompor induksi memasak jauh lebih cepat dan efisien daripada kompor listrik konvensional biasa.",
    ready: true,
  },
  "arusEddyDasarPanci": {
    photo: { src: assetUrl(photo4), credit: "electricalworkbook.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ARUS EDDY DASAR PANCI",
    note: "Arus sirkular terinduksi medan kumparan yang memanaskan logam dasar panci melalui resistansinya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumparanTembagaInduksi",
  "bab-1": "panciFeromagnetik",
  "bab-2": "dapurModernListrik",
  "bab-3": "arusEddyDasarPanci",
  "bab-4": "kumparanTembagaInduksi",
  "vonis": "panciFeromagnetik",
  "sesudahnya": "dapurModernListrik"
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
