import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/chuck-hull.png";
import photo2 from "../assets/photos/fdm-filamen.jpg";
import photo3 from "../assets/photos/meja-kerja-dan-laboratorium.png";
import photo4 from "../assets/photos/irisan-model-digital.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "chuckHull": {
    photo: { src: assetUrl(photo1), credit: "ournationalheroes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHUCK HULL",
    note: "Penemu stereolithography dan pendiri 3D Systems dengan paten 1984.",
    ready: true,
  },
  "fdmFilamen": {
    photo: { src: assetUrl(photo2), credit: "rocheindustry.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FDM FILAMEN",
    note: "Proses printer 3D konsumen yang melelehkan garis filamen plastik.",
    ready: true,
  },
  "mejaKerjaDanLaboratorium": {
    photo: { src: assetUrl(photo3), credit: "www.acimaterials.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA KERJA DAN LABORATORIUM",
    note: "Tempat printer 3D membangun prototipe dari model digital.",
    ready: true,
  },
  "irisanModelDigital": {
    photo: { src: assetUrl(photo4), credit: "www.meshy.ai", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · IRISAN MODEL DIGITAL",
    note: "Pembagian model tiga dimensi menjadi ratusan lapis tipis untuk dicetak.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "chuckHull",
  "bab-1": "fdmFilamen",
  "bab-2": "mejaKerjaDanLaboratorium",
  "bab-3": "irisanModelDigital",
  "bab-4": "chuckHull",
  "vonis": "fdmFilamen",
  "sesudahnya": "mejaKerjaDanLaboratorium"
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
