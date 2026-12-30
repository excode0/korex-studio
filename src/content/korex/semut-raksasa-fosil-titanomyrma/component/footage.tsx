import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/titanomyrma-lubei-raksasa.jpg";
import photo2 from "../assets/photos/formasi-green-river-wyoming.jpg";
import photo3 from "../assets/photos/wyoming-eosen-purba.png";
import photo4 from "../assets/photos/fosil-titanomyrma-utuh-2011.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "titanomyrmaLubeiRaksasa": {
    photo: { src: assetUrl(photo1), credit: "ru.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TITANOMYRMA LUBEI RAKSASA",
    note: "Semut purba Wyoming sebesar kolibri modern dari formasi Green River 52 juta tahun lalu yang fosilnya utuh terawetkan.",
    ready: true,
  },
  "formasiGreenRiverWyoming": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FORMASI GREEN RIVER WYOMING",
    note: "Lapisan danau purba Eosen tempat fosil semut raksasa Titanomyrma ditemukan utuh terawetkan para ilmuwan.",
    ready: true,
  },
  "wyomingEosenPurba": {
    photo: { src: assetUrl(photo3), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WYOMING EOSEN PURBA",
    note: "Danau-danau purba Eosen tempat semut raksasa Titanomyrma hidup berkelana 52 juta tahun lalu di Amerika Utara.",
    ready: true,
  },
  "fosilTitanomyrmaUtuh2011": {
    photo: { src: assetUrl(photo4), credit: "pmc.ncbi.nlm.nih.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FOSIL TITANOMYRMA UTUH 2011",
    note: "Penemuan dan deskripsi fosil semut raksasa utuh di Wyoming yang diterbitkan jurnal paleoentomologi 2011.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "titanomyrmaLubeiRaksasa",
  "bab-1": "formasiGreenRiverWyoming",
  "bab-2": "wyomingEosenPurba",
  "bab-3": "fosilTitanomyrmaUtuh2011",
  "bab-4": "titanomyrmaLubeiRaksasa",
  "vonis": "formasiGreenRiverWyoming",
  "sesudahnya": "wyomingEosenPurba"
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
