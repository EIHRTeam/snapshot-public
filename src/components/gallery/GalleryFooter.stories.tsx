import preview from "../../../.storybook/preview";
import { GalleryFooter } from "./GalleryFooter";

const meta = preview.meta({
  title: "Snapshot/GalleryFooter",
  component: GalleryFooter,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
