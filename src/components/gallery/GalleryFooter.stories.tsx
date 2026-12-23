import preview from "../../../.storybook/preview";
import { GalleryFooter } from "./GalleryFooter";

const meta = preview.meta({
  title: "Snapshot/GalleryFooter",
  component: GalleryFooter,
  parameters: { layout: "fullscreen" },
  args: { lang: "en" },
});

export const Default = meta.story({});
export const SimplifiedChinese = meta.story({ args: { lang: "zh" } });
