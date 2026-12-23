import { useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { TopBar } from "./TopBar";
const meta = preview.meta({
  title: "Snapshot/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen" },
  args: { lang: "en", onLanguage: fn() },
  render: function Interactive(args) {
    const [lang, setLang] = useState(args.lang);
    return <TopBar lang={lang} onLanguage={setLang} />;
  },
});
export const Default = meta.story({});
