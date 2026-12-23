import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Gallery } from "./Gallery";
import { characters } from "./sample";
import { characters as remoteCharacters } from "./remote-sample";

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
