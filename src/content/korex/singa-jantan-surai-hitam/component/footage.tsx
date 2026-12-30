import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/surai-hitam-singa-jantan.png";
import photo2 from "../assets/photos/pilihan-betina-bersurai-gelap.jpg";
import photo3 from "../assets/photos/sabana-afrika-timur-selatan.jpg";
import photo4 from "../assets/photos/penelitian-surai-singa-serengeti.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "suraiHitamSingaJantan": {
    photo: { src: assetUrl(photo1), credit: "www.pupperish.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SURAI HITAM SINGA JANTAN",
    note: "Mantel rambut leher gelap tebal singa jantan penanda kesehatan dan kesuksesan kawin serta bertarungnya di sabana.",
    ready: true,
  },
  "pilihanBetinaBersuraiGelap": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PILIHAN BETINA BERSURAI GELAP",
    note: "Preferensi singa betina pada jantan bersurai gelap tebal sebagai pasangan kawin dan pelindung kelompoknya.",
    ready: true,
  },
  "sabanaAfrikaTimurSelatan": {
    photo: { src: assetUrl(photo3), credit: "www.bigstockphoto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SABANA AFRIKA TIMUR SELATAN",
    note: "Padang rumput tempat kawanan singa bersurai gelap hidup berburu dan kawin sepanjang tahun.",
    ready: true,
  },
  "penelitianSuraiSingaSerengeti": {
    photo: { src: assetUrl(photo4), credit: "examine.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENELITIAN SURAI SINGA SERENGETI",
    note: "Studi lapangan yang menghubungkan kegelapan dan ketebalan surai dengan kesehatan dan kesuksesan kawin jantan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "suraiHitamSingaJantan",
  "bab-1": "pilihanBetinaBersuraiGelap",
  "bab-2": "sabanaAfrikaTimurSelatan",
  "bab-3": "penelitianSuraiSingaSerengeti",
  "bab-4": "suraiHitamSingaJantan",
  "vonis": "pilihanBetinaBersuraiGelap",
  "sesudahnya": "sabanaAfrikaTimurSelatan"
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
