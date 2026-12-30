import React from "react";
import { Composition } from "remotion";
import { KorexVertical } from "./scenes";
import { ALL_CASES } from "../content/cases";
import { totalFrames } from "../lib/story";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="KorexVertical"
      component={KorexVertical}
      width={1080}
      height={1920}
      fps={30}
      defaultProps={{ slug: ALL_CASES[0].slug }}
      calculateMetadata={async ({ props }) => {
        const c = ALL_CASES.find((x) => x.slug === (props as { slug: string }).slug) ?? ALL_CASES[0];
        return { durationInFrames: totalFrames(c) };
      }}
    />
  </>
);
