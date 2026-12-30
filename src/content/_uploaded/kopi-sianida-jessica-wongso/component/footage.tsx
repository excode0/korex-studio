import React from "react";
import { FootagePlate, type PremiumPhoto } from "../../../../remotion/premium/primitives";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
}

/**
 * Modul footage konten ini. Foto yang dipakai hanya aset dari manifest
 * konten ini; tidak mengambil foto kasus lain.
 */
export function pickFootage(c: CaseSeed, chapter: Chapter, salt = 0): FootagePick | null {
  const cuePhoto = chapter.cues.find((cu) => cu.asset.imageUrl);
  if (cuePhoto) {
    const a = cuePhoto.asset;
    return {
      photo: {
        src: a.imageUrl!,
        credit: a.credit,
        license: a.license,
        position: a.kind === "tokoh" ? "center 18%" : "center 50%",
      },
      label: `ARSIP - ${a.label.toUpperCase()}`,
      note: a.caption,
    };
  }
  const all = [
    ...c.cast.map((a) => ({ ...a, kind: "tokoh" as const })),
    ...c.places.map((a) => ({ ...a, kind: "tempat" as const })),
    ...c.evidence.map((a) => ({ ...a, kind: "bukti" as const })),
  ].filter((a) => a.imageUrl);
  if (!all.length) return null;
  const a = all[Math.abs(salt) % all.length];
  return {
    photo: {
      src: a.imageUrl!,
      credit: a.credit,
      license: a.license,
      position: a.kind === "tokoh" ? "center 18%" : "center 50%",
    },
    label: `ARSIP KONTEKS - ${a.label.toUpperCase()}`,
    note: a.caption,
  };
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt);
  return (
    <FootagePlate
      {...rest}
      slug={c.slug}
      chapterId={chapterId ?? chapter.id}
      photo={pick?.photo}
      label={pick?.label}
      note={pick?.note}
    />
  );
}
