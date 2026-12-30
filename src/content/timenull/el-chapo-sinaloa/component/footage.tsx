import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/joaqu-n-el-chapo-guzm-n.jpg";
import photo2 from "../assets/photos/terowongan-almoloya-meksiko.jpg";
import photo3 from "../assets/photos/pengadilan-federal-brooklyn-as.jpg";
import photo4 from "../assets/photos/terowongan-kabur-2015.jpg";
import photo5 from "../assets/photos/vonis-seumur-hidup-brooklyn-2019.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "joaquNElChapoGuzmN": {
    photo: { src: assetUrl(photo1), credit: "DEA", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JOAQUÍN ‘EL CHAPO’ GUZMÁN",
    note: "Pemimpin Kartel Sinaloa; divonis seumur hidup 2019 di Brooklyn.",
    ready: true,
  },
  "terowonganAlmoloyaMeksiko": {
    photo: { src: assetUrl(photo2), credit: "Brenda Selena Medina", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · TEROWONGAN ALMOLOYA, MEKSIKO",
    note: "Jalur kabur kedua El Chapo (2015) sepanjang 1,5 km.",
    ready: true,
  },
  "pengadilanFederalBrooklynAs": {
    photo: { src: assetUrl(photo3), credit: "Sashimi-b", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · PENGADILAN FEDERAL BROOKLYN, AS",
    note: "Tempat vonis seumur hidup dijatuhkan (2019).",
    ready: true,
  },
  "terowonganKabur2015": {
    photo: { src: assetUrl(photo4), credit: "DEA", license: "Public domain", position: "center 50%" },
    label: "ARSIP · TEROWONGAN KABUR 2015",
    note: "Terowongan berlitang dari sel ke rumah seberang penjara.",
    ready: true,
  },
  "vonisSeumurHidupBrooklyn2019": {
    photo: { src: assetUrl(photo5), credit: "DEA", license: "Public domain", position: "center 50%" },
    label: "ARSIP · VONIS SEUMUR HIDUP BROOKLYN 2019",
    note: "Putusan pengadilan federal AS atas dakwaan narkotika & kekerasan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "joaquNElChapoGuzmN",
  "bab-1": "terowonganAlmoloyaMeksiko",
  "bab-2": "pengadilanFederalBrooklynAs",
  "bab-3": "terowonganKabur2015",
  "bab-4": "vonisSeumurHidupBrooklyn2019",
  "vonis": "joaquNElChapoGuzmN",
  "sesudahnya": "terowonganAlmoloyaMeksiko"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
