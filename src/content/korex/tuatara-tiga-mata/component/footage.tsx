import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tuatara-tiga-mata-selandia.jpg";
import photo2 from "../assets/photos/mata-parietal-tuatara.jpg";
import photo3 from "../assets/photos/pulau-bebas-predator-selandia-baru.jpg";
import photo4 from "../assets/photos/anatomi-mata-parietal-tuatara.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tuataraTigaMataSelandia": {
    photo: { src: assetUrl(photo1), credit: "auto.vercity.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TUATARA TIGA MATA SELANDIA",
    note: "Reptil ordo tunggal Selandia Baru bermata parietal ketiga di atas kepalanya dari garis dinosaurus purbanya.",
    ready: true,
  },
  "mataParietalTuatara": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MATA PARIETAL TUATARA",
    note: "Organ fotosensitif ketiga di puncak tengkorak tuatara yang bereaksi cahaya mengatur ritme hari dan musimannya.",
    ready: true,
  },
  "pulauBebasPredatorSelandiaBaru": {
    photo: { src: assetUrl(photo3), credit: "predatorfreenz.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PULAU BEBAS PREDATOR SELANDIA BARU",
    note: "Pulau-pulau dingin lepas pantai tempat tuatara purba bertahan hidup dari predator mamalia pendatang baru.",
    ready: true,
  },
  "anatomiMataParietalTuatara": {
    photo: { src: assetUrl(photo4), credit: "vkvideo.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANATOMI MATA PARIETAL TUATARA",
    note: "Dokumentasi herpetologi atas mata ketiga parietal dan umur panjang tuatara Selandia Baru yang purba itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tuataraTigaMataSelandia",
  "bab-1": "mataParietalTuatara",
  "bab-2": "pulauBebasPredatorSelandiaBaru",
  "bab-3": "anatomiMataParietalTuatara",
  "bab-4": "tuataraTigaMataSelandia",
  "vonis": "mataParietalTuatara",
  "sesudahnya": "pulauBebasPredatorSelandiaBaru"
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
