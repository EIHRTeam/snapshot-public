import { expect, spyOn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Gallery } from "./Gallery";
import { characters } from "./sample";
import { characters as remoteCharacters } from "./remote-sample";

const legacyChrome =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.125 Safari/537.36";

function useLegacyChrome() {
  const userAgent = spyOn(navigator, "userAgent", "get").mockReturnValue(
    legacyChrome,
  );
  return () => userAgent.mockRestore();
}

const meta = preview.meta({
  title: "Snapshot/Gallery",
  component: Gallery,
  render: (args) => <Gallery key={args.initialLanguage} {...args} />,
  parameters: { layout: "fullscreen" },
  args: { characters },
  argTypes: { characters: { control: false } },
});
export const Browse = meta.story({});
export const SelectionBar = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /Front view/ }));
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "1 selected" })).toBeVisible(),
    );
    await expect(
      canvas.getByRole("button", { name: "Download selected" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Clear selection" }),
    ).toBeVisible();
  },
});
export const SimplifiedChinese = meta.story({
  args: { initialLanguage: "zh" },
});
export const MultipleCharacters = meta.story({
  args: { characters: remoteCharacters },
});
export const UnsupportedBrowser = meta.story({
  beforeEach: useLegacyChrome,
  play: async ({ canvas, userEvent }) => {
    const [message] = await canvas.findAllByText(
      "Your browser is too old to display thumbnails",
    );
    const tile = message.closest("button")!;
    await expect(tile.querySelector("img")).toBeNull();

    await userEvent.click(tile);
    const photo = await canvas.findByRole("img", {
      name: "Endministrator (Female) · Front view",
    });
    await expect(photo).toHaveAttribute("src", characters[0].images[0].url);
  },
});
export const Weapons = meta.story({ args: { section: "weapons" } });
export const Threats = meta.story({ args: { section: "threats" } });
