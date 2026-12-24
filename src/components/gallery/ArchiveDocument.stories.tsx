import preview from "../../../.storybook/preview";
import { ArchiveDocument } from "./ArchiveDocument";

const meta = preview.meta({
  title: "Snapshot/ArchiveDocument",
  component: ArchiveDocument,
  parameters: { layout: "fullscreen" },
  args: { section: "about" },
});

export const About = meta.story({});
export const Copyright = meta.story({ args: { section: "copyright" } });
export const SimplifiedChinese = meta.story({
  args: { section: "copyright", initialLanguage: "zh" },
});
