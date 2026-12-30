import React from "react";
import type { NarasiProps } from "../../../component-types";
import { TNCaption } from "../../ui";

export function Narasi({ chapter, dur, dir, bottom, maxWidth }: NarasiProps) {
  return (
    <TNCaption
      dir={dir}
      chapter={chapter}
      dur={dur}
      bottom={bottom}
      maxWidth={maxWidth}
    />
  );
}
