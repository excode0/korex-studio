import React from "react";
import type { NarasiProps } from "../../../component-types";
import { EXCaption } from "../../ui";

export function Narasi({ chapter, dur, dir, bottom, maxWidth }: NarasiProps) {
  return <EXCaption dir={dir} chapter={chapter} dur={dur} bottom={bottom} maxWidth={maxWidth} />;
}
