import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tupai-terbang-patagium.jpg";
import photo2 from "../assets/photos/patagium-tupai-terbang.jpg";
import photo3 from "../assets/photos/hutan-malam-asia-amerika.jpg";
import photo4 from "../assets/photos/pengamatan-luncur-tupai-terbang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tupaiTerbangPatagium": {
    photo: { src: assetUrl(photo1), credit: "biodiversity.rayonier.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TUPAI TERBANG PATAGIUM",
    note: "Mamalia pengerat malam berselaput patagium antara kaki depan belakangnya yang meluncur antarpohon hutan pada malam hari.",
    ready: true,
  },
  "patagiumTupaiTerbang": {
    photo: { src: assetUrl(photo2), credit: "www.whizzpopbang.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PATAGIUM TUPAI TERBANG",
    note: "Selaput kulit berbulu membentang kaki depan belakang yang menjadi parasut luncur tupai terbang antarpohonnya.",
    ready: true,
  },
  "hutanMalamAsiaAmerika": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN MALAM ASIA AMERIKA",
    note: "Hutan-hutan tempat tupai terbang meluncur malam hari antarpohon mencari makanan dan tempat tinggalnya.",
    ready: true,
  },
  "pengamatanLuncurTupaiTerbang": {
    photo: { src: assetUrl(photo4), credit: "www.lovetoknowpets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAMATAN LUNCUR TUPAI TERBANG",
    note: "Dokumentasi perilaku meluncur patagium tupai terbang malam hari antarpohon di hutan-hutan habitatnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tupaiTerbangPatagium",
  "bab-1": "patagiumTupaiTerbang",
  "bab-2": "hutanMalamAsiaAmerika",
  "bab-3": "pengamatanLuncurTupaiTerbang",
  "bab-4": "tupaiTerbangPatagium",
  "vonis": "patagiumTupaiTerbang",
  "sesudahnya": "hutanMalamAsiaAmerika"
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
