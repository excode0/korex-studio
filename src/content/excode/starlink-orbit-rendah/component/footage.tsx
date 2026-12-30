import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/konstelasi-starlink.jpg";
import photo2 from "../assets/photos/terminal-phased-array.jpg";
import photo3 from "../assets/photos/wilayah-terpencil-dan-bergerak.jpg";
import photo4 from "../assets/photos/latensi-leo-vs-geo.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "konstelasiStarlink": {
    photo: { src: assetUrl(photo1), credit: "life.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONSTELASI STARLINK",
    note: "Ribuan satelit LEO SpaceX penyedia broadband global.",
    ready: true,
  },
  "terminalPhasedArray": {
    photo: { src: assetUrl(photo2), credit: "tengrinews.kz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERMINAL PHASED-ARRAY",
    note: "Antena pengguna yang secara elektronik mengarahkan berkas ke satelit lewat.",
    ready: true,
  },
  "wilayahTerpencilDanBergerak": {
    photo: { src: assetUrl(photo3), credit: "www.space.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WILAYAH TERPENCIL DAN BERGERAK",
    note: "Tempat internet orbit rendah paling terasa bedanya.",
    ready: true,
  },
  "latensiLeoVsGeo": {
    photo: { src: assetUrl(photo4), credit: "istorespb.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LATENSI LEO VS GEO",
    note: "Perbandingan waktu tempuh sinyal orbit rendah dan geostasioner.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "konstelasiStarlink",
  "bab-1": "terminalPhasedArray",
  "bab-2": "wilayahTerpencilDanBergerak",
  "bab-3": "latensiLeoVsGeo",
  "bab-4": "konstelasiStarlink",
  "vonis": "terminalPhasedArray",
  "sesudahnya": "wilayahTerpencilDanBergerak"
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
