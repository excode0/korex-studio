import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/triac-dimmer-pemotong-fasa.png";
import photo2 from "../assets/photos/gelombang-ac-terpotong.jpg";
import photo3 from "../assets/photos/ruang-keluarga-lampu-redup.jpg";
import photo4 from "../assets/photos/pemotongan-fasa-dimmer.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "triacDimmerPemotongFasa": {
    photo: { src: assetUrl(photo1), credit: "components101.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TRIAC DIMMER PEMOTONG FASA",
    note: "Komponen semikonduktor pengatur nyala gelombang AC yang menunda pemicuan setiap setengah siklusnya mengatur terang lampu penggunanya.",
    ready: true,
  },
  "gelombangAcTerpotong": {
    photo: { src: assetUrl(photo2), credit: "www.kaoyi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GELOMBANG AC TERPOTONG",
    note: "Bentuk gelombang tegangan bolak-balik yang sebagian awalnya dipotong TRIAC setiap setengah siklusnya mencapai lampu pijar penggunanya.",
    ready: true,
  },
  "ruangKeluargaLampuRedup": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG KELUARGA LAMPU REDUP",
    note: "Ruang rumah tempat dimmer TRIAC mengatur suasana cahaya lampu pijar penggunanya setiap malam harinya yang nyaman.",
    ready: true,
  },
  "pemotonganFasaDimmer": {
    photo: { src: assetUrl(photo4), credit: "www.sparkwelding.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PEMOTONGAN FASA DIMMER",
    note: "Pengaturan sudut penyalaan TRIAC pada setiap setengah gelombang AC yang menentukan tegangan efektif lampu pijarnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "triacDimmerPemotongFasa",
  "bab-1": "gelombangAcTerpotong",
  "bab-2": "ruangKeluargaLampuRedup",
  "bab-3": "pemotonganFasaDimmer",
  "bab-4": "triacDimmerPemotongFasa",
  "vonis": "gelombangAcTerpotong",
  "sesudahnya": "ruangKeluargaLampuRedup"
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
