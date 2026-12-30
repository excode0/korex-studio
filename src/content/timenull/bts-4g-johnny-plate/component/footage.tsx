import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/johnny-g-plate.jpg";
import photo2 from "../assets/photos/kantor-bakti-kominfo-jakarta.jpg";
import photo3 from "../assets/photos/gedung-kejaksaan-agung-ri.jpg";
import photo4 from "../assets/photos/kerugian-audit-rp-8-03-triliun.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "johnnyGPlate": {
    photo: { src: assetUrl(photo1), credit: "Ministry of Communication and Informatics (Indonesia)", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JOHNNY G. PLATE",
    note: "Menteri Kominfo (2019–2023) yang ditetapkan sebagai tersangka oleh Kejagung pada 17 Mei 2023 dan divonis 15 tahun penjara.",
    ready: true,
  },
  "kantorBaktiKominfoJakarta": {
    photo: { src: assetUrl(photo2), credit: "Kementerian Komunikasi dan Informatika Republik Indonesia", license: "Public domain", position: "center 50%" },
    label: "ARSIP · KANTOR BAKTI KOMINFO, JAKARTA",
    note: "Gedung Kementerian Komunikasi dan Informatika (arsip 2013), induk lembaga pengelola proyek BTS 4G wilayah 3T.",
    ready: true,
  },
  "gedungKejaksaanAgungRi": {
    photo: { src: assetUrl(photo3), credit: "Medelam", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · GEDUNG KEJAKSAAN AGUNG RI",
    note: "Gedung Kejaksaan Agung RI (arsip 2025), tempat Johnny G. Plate ditetapkan sebagai tersangka dan ditahan pada 17 Mei 2023.",
    ready: true,
  },
  "kerugianAuditRp803Triliun": {
    photo: { src: assetUrl(photo4), credit: "DARMAS SB", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · KERUGIAN AUDIT RP 8,03 TRILIUN",
    note: "Foto konteks menara BTS seluler di daerah pedesaan Indonesia (bukan foto proyek spesifik BAKTI).",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "johnnyGPlate",
  "bab-1": "kerugianAuditRp803Triliun",
  "bab-2": "gedungKejaksaanAgungRi",
  "bab-3": "johnnyGPlate",
  "bab-4": "johnnyGPlate",
  "bab-5": "gedungKejaksaanAgungRi",
  "vonis": "johnnyGPlate",
  "sesudahnya": "kerugianAuditRp803Triliun"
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
