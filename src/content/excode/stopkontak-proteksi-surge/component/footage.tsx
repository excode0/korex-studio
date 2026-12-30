import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/varistor-mov-surge.jpg";
import photo2 from "../assets/photos/tanah-listrik-stopkontak.jpg";
import photo3 from "../assets/photos/stopkontak-proteksi-rumah.jpg";
import photo4 from "../assets/photos/lonjakan-tegangan-jaringan.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "varistorMovSurge": {
    photo: { src: assetUrl(photo1), credit: "www.elecinsight.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VARISTOR MOV SURGE",
    note: "Komponen pengaman yang resistansinya anjlok mencengkeram lonjakan tegangan mengalirkannya ke tanah melindungi perangkat elektronik penggunanya.",
    ready: true,
  },
  "tanahListrikStopkontak": {
    photo: { src: assetUrl(photo2), credit: "www.electrical-knowhow.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TANAH LISTRIK STOPKONTAK",
    note: "Jalur pengaman ke tanah yang mengalirkan energi lonjakan tegangan berlebih menjauhi perangkat elektronik penggunanya yang berharga.",
    ready: true,
  },
  "stopkontakProteksiRumah": {
    photo: { src: assetUrl(photo3), credit: "www.touristsecrets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STOPKONTAK PROTEKSI RUMAH",
    note: "Colokan pelindung yang perangkat elektronik rumah tangga penggunanya aman di balik cengkeraman MOV-nya setiap hari.",
    ready: true,
  },
  "lonjakanTeganganJaringan": {
    photo: { src: assetUrl(photo4), credit: "www.cncele.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LONJAKAN TEGANGAN JARINGAN",
    note: "Ledakan tegangan sesaat dari petir atau switching jaringan yang dapat merusak perangkat elektronik dalam nanodetik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "varistorMovSurge",
  "bab-1": "tanahListrikStopkontak",
  "bab-2": "stopkontakProteksiRumah",
  "bab-3": "lonjakanTeganganJaringan",
  "bab-4": "varistorMovSurge",
  "vonis": "tanahListrikStopkontak",
  "sesudahnya": "stopkontakProteksiRumah"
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
