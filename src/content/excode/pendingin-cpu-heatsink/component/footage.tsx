import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/heatsink-aluminium-bersirip.jpg";
import photo2 from "../assets/photos/pasta-termal-cpu.jpg";
import photo3 from "../assets/photos/komputer-desktop-pengguna.jpg";
import photo4 from "../assets/photos/sirip-heatsink-pendingin.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "heatsinkAluminiumBersirip": {
    photo: { src: assetUrl(photo1), credit: "www.enrgtech.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HEATSINK ALUMINIUM BERSIRIP",
    note: "Blok logam bersirip luas penampung panas prosesor yang membuang kalornya ke aliran udara kipas pendingin komputernnya.",
    ready: true,
  },
  "pastaTermalCpu": {
    photo: { src: assetUrl(photo2), credit: "www.windowscentral.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PASTA TERMAL CPU",
    note: "Bahan penghantar panas di antara prosesor dan heatsink yang mengisi celah mikroskopis permukaan logamnya.",
    ready: true,
  },
  "komputerDesktopPengguna": {
    photo: { src: assetUrl(photo3), credit: "www.ebay.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMPUTER DESKTOP PENGGUNA",
    note: "Ruang kerja prosesor yang heatsink dan kipasnya membuang panas ratusan watt sepanjang operasi hariannya.",
    ready: true,
  },
  "siripHeatsinkPendingin": {
    photo: { src: assetUrl(photo4), credit: "wanhengda-thermal.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SIRIP HEATSINK PENDINGIN",
    note: "Lembaran logam tipis berjajar luas yang memperluas permukaan buang panas prosesor ke aliran udara kipasnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "heatsinkAluminiumBersirip",
  "bab-1": "pastaTermalCpu",
  "bab-2": "komputerDesktopPengguna",
  "bab-3": "siripHeatsinkPendingin",
  "bab-4": "heatsinkAluminiumBersirip",
  "vonis": "pastaTermalCpu",
  "sesudahnya": "komputerDesktopPengguna"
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
