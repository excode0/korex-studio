import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumparan-nichrome-kompor.jpg";
import photo2 from "../assets/photos/dasar-panci-di-atas-spiral.jpg";
import photo3 from "../assets/photos/dapur-listrik-konvensional.jpg";
import photo4 from "../assets/photos/pendaran-oranye-kumparan-panas.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumparanNichromeKompor": {
    photo: { src: assetUrl(photo1), credit: "metotechnics.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMPARAN NICHROME KOMPOR",
    note: "Spiral paduan nikel-kromium pamanas resistif yang berpendar oranye menghantarkan kalor ke dasar panci di atasnya.",
    ready: true,
  },
  "dasarPanciDiAtasSpiral": {
    photo: { src: assetUrl(photo2), credit: "www.bluematchbox.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DASAR PANCI DI ATAS SPIRAL",
    note: "Dasar panci logam yang menyerap kalor konduksi langsung dari spiral nichrome panas di bawahnya.",
    ready: true,
  },
  "dapurListrikKonvensional": {
    photo: { src: assetUrl(photo3), credit: "www.howdens.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR LISTRIK KONVENSIONAL",
    note: "Dapur rumah dengan kompor spiral nichrome berpendar oranye yang memasak keluarga setiap hari.",
    ready: true,
  },
  "pendaranOranyeKumparanPanas": {
    photo: { src: assetUrl(photo4), credit: "kindle-tech.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENDARAN ORANYE KUMPARAN PANAS",
    note: "Cahaya kemerahan kumparan nichrome pada suhu kerja tinggi yang menandakan elemen pemanasnya menyala penuh.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumparanNichromeKompor",
  "bab-1": "dasarPanciDiAtasSpiral",
  "bab-2": "dapurListrikKonvensional",
  "bab-3": "pendaranOranyeKumparanPanas",
  "bab-4": "kumparanNichromeKompor",
  "vonis": "dasarPanciDiAtasSpiral",
  "sesudahnya": "dapurListrikKonvensional"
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
