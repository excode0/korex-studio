import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bambu-berbunga-massal-gregarious.jpg";
import photo2 from "../assets/photos/ledakan-biji-bambu-hutan.jpg";
import photo3 from "../assets/photos/hutan-bambu-tropis-asia-afrika-amerika.jpg";
import photo4 from "../assets/photos/ekologi-pembungaan-massal-bambu.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bambuBerbungaMassalGregarious": {
    photo: { src: assetUrl(photo1), credit: "ebmaterial.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BAMBU BERBUNGA MASSAL GREGARIOUS",
    note: "Bambu tropis berbunga serentak seumur hidupnya puluhan tahun lalu mati massal setelah bijinya melimpah di hutan-hutan tropisnya.",
    ready: true,
  },
  "ledakanBijiBambuHutan": {
    photo: { src: assetUrl(photo2), credit: "bambubatu.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEDAKAN BIJI BAMBU HUTAN",
    note: "Produksi biji raksasa pembungaan massal bambu yang mendatangkan ledakan populasi hewan pemakan biji di hutan tropisnya sesudahnya.",
    ready: true,
  },
  "hutanBambuTropisAsiaAfrikaAmerika": {
    photo: { src: assetUrl(photo3), credit: "environesia.co.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN BAMBU TROPIS ASIA AFRIKA AMERIKA",
    note: "Hutan-hutan tropis tempat bambu gregarious flowering mekar serentak puluhan tahun sekali lalu mati massal di seluruh tegakannya.",
    ready: true,
  },
  "ekologiPembungaanMassalBambu": {
    photo: { src: assetUrl(photo4), credit: "www.guaduabamboo.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKOLOGI PEMBUNGAAN MASSAL BAMBU",
    note: "Dokumentasi siklus berbunga serentak dan kematian massal bambu tropis yang dipelajari ahli ekologi tumbuhan dunia.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bambuBerbungaMassalGregarious",
  "bab-1": "ledakanBijiBambuHutan",
  "bab-2": "hutanBambuTropisAsiaAfrikaAmerika",
  "bab-3": "ekologiPembungaanMassalBambu",
  "bab-4": "bambuBerbungaMassalGregarious",
  "vonis": "ledakanBijiBambuHutan",
  "sesudahnya": "hutanBambuTropisAsiaAfrikaAmerika"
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
