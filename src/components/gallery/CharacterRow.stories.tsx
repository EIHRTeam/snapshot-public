import { useState } from "react";
import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { CharacterRow } from "./CharacterRow";
import { ImageViewer } from "./ImageViewer";
import { type Asset, toggleAssets } from "./catalog";
import { endministrator as character } from "./sample";

const meta = preview.meta({
  title: "Snapshot/CharacterRow",
  component: CharacterRow,
  args: {
    character,
    lang: "en",
    indices: character.images.map((_, index) => index),
    selected: new Set<string>(),
    onToggle: fn(),
    onOpen: fn(),
  },
  argTypes: { selected: { control: false }, indices: { control: false } },
  render: function Interactive(args) {
    const [index, setIndex] = useState<number | null>(null);
    const [selected, setSelected] = useState(args.selected);
    function toggle(images: Asset[]) {
      setSelected((prev) => toggleAssets(prev, images));
      args.onToggle(images);
    }
    return (
      <>
        <CharacterRow
          {...args}
          selected={selected}
          onToggle={toggle}
          onOpen={(i) => {
            setIndex(i);
            args.onOpen(i);
          }}
        />
        {index !== null && (
          <ImageViewer
            character={args.character}
            initialIndex={index}
            lang={args.lang}
            onClose={() => setIndex(null)}
          />
        )}
      </>
    );
  },
});
export const Default = meta.story({});
export const Review = meta.story({
  args: { indices: [3], selected: new Set([character.images[3].id]) },
});
export const Partial = meta.story({
  args: { selected: new Set([character.images[1].id]) },
});
export const Selected = meta.story({
  args: { selected: new Set(character.images.map((image) => image.id)) },
});

export const SelectionMode = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const [first, second] = canvas.getAllByRole("button");
    const firstCheck = canvas.getByRole("checkbox", { name: /Front view/ });
    await userEvent.click(firstCheck);
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(first);
    await expect(firstCheck).toHaveAttribute("aria-checked", "false");
    await userEvent.click(second);
    await expect(args.onOpen).not.toHaveBeenCalled();
    await expect(first).not.toHaveAttribute("aria-pressed");
  },
});
