import type { Chapter } from "../lib/story";

export type SceneProps = {
  chapter: Chapter;
  index: number;
  total: number;
};
