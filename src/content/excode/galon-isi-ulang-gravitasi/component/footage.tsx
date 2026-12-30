import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tangki-atas-dispenser-isi-ulang.png";
import photo2 from "../assets/photos/keran-dispenser-gravitasi.png";
import photo3 from "../assets/photos/warung-dan-depot-isi-ulang.jpg";
import photo4 from "../assets/photos/tekanan-hidrostatik-air.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tangkiAtasDispenserIsiUlang": {
    photo: { src: assetUrl(photo1), credit: "wellsmalaysia.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TANGKI ATAS DISPENSER ISI ULANG",
    note: "Tangki air tinggi dispenser yang tekanannya oleh gravitasi mendorong air keluar keran bawahnya ke wadah pelanggan.",
    ready: true,
  },
  "keranDispenserGravitasi": {
    photo: { src: assetUrl(photo2), credit: "nelsonwater.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KERAN DISPENSER GRAVITASI",
    note: "Keran bawah dispenser yang membuka aliran air oleh tekanan kolom tangki atasnya saat tuas ditekan pelanggan.",
    ready: true,
  },
  "warungDanDepotIsiUlang": {
    photo: { src: assetUrl(photo3), credit: "br.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WARUNG DAN DEPOT ISI ULANG",
    note: "Tempat dispenser gravitasi mengisi jeriken pelanggan dengan air tangki atasnya setiap hari tanpa pompa listrik.",
    ready: true,
  },
  "tekananHidrostatikAir": {
    photo: { src: assetUrl(photo4), credit: "www.dubai-sensor.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TEKANAN HIDROSTATIK AIR",
    note: "Tekanan fluida oleh ketinggian kolom cairannya yang mendorong air keluar keran dispenser isi ulang di bawahnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tangkiAtasDispenserIsiUlang",
  "bab-1": "keranDispenserGravitasi",
  "bab-2": "warungDanDepotIsiUlang",
  "bab-3": "tekananHidrostatikAir",
  "bab-4": "tangkiAtasDispenserIsiUlang",
  "vonis": "keranDispenserGravitasi",
  "sesudahnya": "warungDanDepotIsiUlang"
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
