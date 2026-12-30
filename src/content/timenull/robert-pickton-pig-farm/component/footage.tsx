import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/robert-pickton.jpg";
import photo2 from "../assets/photos/polisi-port-coquitlam.jpg";
import photo3 from "../assets/photos/port-coquitlam-british-columbia.jpg";
import photo4 from "../assets/photos/vonis-26-dakwaan-2007-08.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "robertPickton": {
    photo: { src: assetUrl(photo1), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ROBERT PICKTON",
    note: "Terpidana 26 dakwaan pembunuhan Kanada, wafat 2024 di penjara.",
    ready: true,
  },
  "polisiPortCoquitlam": {
    photo: { src: assetUrl(photo2), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · POLISI PORT COQUITLAM",
    note: "Tim yang menggeledah peternakan Pickton pada Februari 2002 dan menemukan sisa korban.",
    ready: true,
  },
  "portCoquitlamBritishColumbia": {
    photo: { src: assetUrl(photo3), credit: "www.bielousov.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PORT COQUITLAM, BRITISH COLUMBIA",
    note: "Peternakan babi Pickton tempat sisa korban ditemukan pada 2002.",
    ready: true,
  },
  "vonis26Dakwaan200708": {
    photo: { src: assetUrl(photo4), credit: "the-line-up.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 26 DAKWAAN 2007–08",
    note: "Putusan pengadilan Kanada atas enam dakwaan utama dan kesepakatan 20 dakwaan lain.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "robertPickton",
  "bab-1": "polisiPortCoquitlam",
  "bab-2": "portCoquitlamBritishColumbia",
  "bab-3": "vonis26Dakwaan200708",
  "bab-4": "robertPickton",
  "vonis": "polisiPortCoquitlam",
  "sesudahnya": "portCoquitlamBritishColumbia"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
