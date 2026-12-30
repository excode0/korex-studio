import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/data-edid-monitor.jpg";
import photo2 from "../assets/photos/jabat-tangan-hdcp.jpg";
import photo3 from "../assets/photos/meja-kerja-dan-tv-ruang-keluarga.jpg";
import photo4 from "../assets/photos/data-edid-resolusi-didukung.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dataEdidMonitor": {
    photo: { src: assetUrl(photo1), credit: "www.extron.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DATA EDID MONITOR",
    note: "Blok identitas kemampuan layar yang dibaca sumber sebelum negosiasi format tampilan HDMI dimulai.",
    ready: true,
  },
  "jabatTanganHdcp": {
    photo: { src: assetUrl(photo2), credit: "www.minitool.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JABAT TANGAN HDCP",
    note: "Negosiasi kunci konten antara sumber dan layar yang mengizinkan sinyal video akhirnya mengalir.",
    ready: true,
  },
  "mejaKerjaDanTvRuangKeluarga": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA KERJA DAN TV RUANG KELUARGA",
    note: "Tempat laptop dan televisi saling bernegosiasi kemampuan tampilannya setiap kali kabel HDMI dicolokkan.",
    ready: true,
  },
  "dataEdidResolusiDidukung": {
    photo: { src: assetUrl(photo4), credit: "electronicshelponline.blogspot.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DATA EDID RESOLUSI DIDUKUNG",
    note: "Daftar resolusi dan laju refresh resmi sebuah monitor dalam blok EDID yang dikirimkannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dataEdidMonitor",
  "bab-1": "jabatTanganHdcp",
  "bab-2": "mejaKerjaDanTvRuangKeluarga",
  "bab-3": "dataEdidResolusiDidukung",
  "bab-4": "dataEdidMonitor",
  "vonis": "jabatTanganHdcp",
  "sesudahnya": "mejaKerjaDanTvRuangKeluarga"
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
