import React from "react";
import { Composition } from "remotion";
import { KorexVertical } from "./scenes";
import { totalFrames } from "../lib/story";

/**
 * Metadata dimuat dinamis: registry seluruh konten TIDAK masuk bundle awal
 * (preview web hanya mengunduh chunk slug yang dibuka). Untuk render CLI/
 * GitHub, calculateMetadata tetap menyelesaikan durasi dari slug.
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="KorexVertical"
      component={KorexVertical}
      width={1080}
      height={1920}
      fps={30}
      defaultProps={{ slug: "kasus-duren-tiga-sambo" }}
      calculateMetadata={async ({ props }) => {
        const { ALL_CASES } = await import("../content/cases");
        const c = ALL_CASES.find((x) => x.slug === (props as { slug: string }).slug) ?? ALL_CASES[0];
        return { durationInFrames: totalFrames(c) };
      }}
    />
  </>
);
