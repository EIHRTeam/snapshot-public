import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { TopBar } from "./TopBar";
const meta = preview.meta({
  title: "Snapshot/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen" },
  args: { lang: "en", onLanguage: fn() },
  render: function Interactive(args) {
    const [lang, setLang] = useState(args.lang);
    return <TopBar {...args} lang={lang} onLanguage={setLang} />;
  },
});
export const Default = meta.story({});
export const Weapons = meta.story({ args: { section: "weapons" } });
export const LanguageMenu = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Language" }));
    const page = within(canvasElement.ownerDocument.body);
    await expect(
      await page.findByRole("option", { selected: true }),
    ).toHaveTextContent("English");
  },
});
export const MobileMenu = meta.story({
  globals: { viewport: { value: "mobile2" } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
    const menu = within(
      canvas.getByRole("dialog", { name: "Main navigation" }),
    );
    await expect(
      menu.getByRole("link", { name: "Characters" }),
    ).toHaveAttribute("aria-current", "page");
    await expect(menu.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    await expect(menu.getByRole("link", { name: "Copyright" })).toHaveAttribute(
      "href",
      "/copyright",
    );
    await expect(
      menu.getByRole("button", { name: "Close menu" }),
    ).toBeVisible();
  },
});

export const MobileLanguageMenu = meta.story({
  globals: { viewport: { value: "mobile2" } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
    const menu = within(canvas.getByRole("dialog"));
    await userEvent.click(menu.getByRole("combobox", { name: "Language" }));
    const option = await menu.findByRole("option", { name: "简体中文" });
    await waitFor(() => expect(option).toBeVisible());
  },
});
