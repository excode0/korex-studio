import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rafael-alun-trisambodo.jpg";
import photo2 from "../assets/photos/ernie-meike-torundek.jpg";
import photo3 from "../assets/photos/lhkpn-aset-keluarga.jpg";
import photo4 from "../assets/photos/rubicon-harley-keluarga.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rafaelAlunTrisambodo": {
    photo: { src: assetUrl(photo1), credit: "AntaraTV", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · RAFAEL ALUN TRISAMBODO",
    note: "Pejabat Ditjen Pajak; divonis gratifikasi & TPPU.",
    ready: true,
  },
  "ernieMeikeTorundek": {
    photo: { src: assetUrl(photo2), credit: "AntaraTV", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · ERNIE MEIKE TORUNDEK",
    note: "Isteri Rafael yang diadili dalam perkara pencucian uang terkait.",
    ready: true,
  },
  "lhkpnAsetKeluarga": {
    photo: { src: assetUrl(photo3), credit: "AntaraTV", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · LHKPN & ASET KELUARGA",
    note: "Harta puluhan miliar yang tak sebanding gaji pejabat pajak.",
    ready: true,
  },
  "rubiconHarleyKeluarga": {
    photo: { src: assetUrl(photo4), credit: "AntaraTV", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · RUBICON & HARLEY KELUARGA",
    note: "Kendaraan mewah yang memicu amarah publik & audit KPK.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rafaelAlunTrisambodo",
  "bab-1": "ernieMeikeTorundek",
  "bab-2": "lhkpnAsetKeluarga",
  "bab-3": "rubiconHarleyKeluarga",
  "bab-4": "rafaelAlunTrisambodo",
  "bab-5": "ernieMeikeTorundek",
  "vonis": "lhkpnAsetKeluarga",
  "sesudahnya": "rubiconHarleyKeluarga"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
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
