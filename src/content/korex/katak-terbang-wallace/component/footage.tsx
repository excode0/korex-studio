import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/katak-terbang-wallace.jpg";
import photo2 from "../assets/photos/selaput-jari-kaki-katak.jpg";
import photo3 from "../assets/photos/kanopi-hutan-borneo-malaysia.jpg";
import photo4 from "../assets/photos/pengamatan-luncur-katak-wallace.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "katakTerbangWallace": {
    photo: { src: assetUrl(photo1), credit: "imgur.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATAK TERBANG WALLACE",
    note: "Katak pohon Borneo Malaysia yang meluncur antarpohon dengan selaput jari kakinya sebagai parasut hidup.",
    ready: true,
  },
  "selaputJariKakiKatak": {
    photo: { src: assetUrl(photo2), credit: "palmoildetectives.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SELAPUT JARI KAKI KATAK",
    note: "Selaput sangat lebar di antara jari kaki katak terbang yang membuka menjadi parasut luncur antarpohonnya.",
    ready: true,
  },
  "kanopiHutanBorneoMalaysia": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KANOPI HUTAN BORNEO MALAYSIA",
    note: "Kanopi hujan tempat katak terbang Wallace meluncur antarpohon tanpa pernah menyentuh lantai hutan di bawahnya.",
    ready: true,
  },
  "pengamatanLuncurKatakWallace": {
    photo: { src: assetUrl(photo4), credit: "de.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAMATAN LUNCUR KATAK WALLACE",
    note: "Dokumentasi perilaku meluncur katak pohon Rhacophorus antarpohon di hutan hujan Asia Tenggara.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "katakTerbangWallace",
  "bab-1": "selaputJariKakiKatak",
  "bab-2": "kanopiHutanBorneoMalaysia",
  "bab-3": "pengamatanLuncurKatakWallace",
  "bab-4": "katakTerbangWallace",
  "vonis": "selaputJariKakiKatak",
  "sesudahnya": "kanopiHutanBorneoMalaysia"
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
