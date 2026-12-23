import { useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { CharacterTile } from "./CharacterTile";
import { endministrator as character } from "./sample";
import { characters as remoteCharacters } from "./remote-sample";

const meta = preview.meta({
  title: "Snapshot/CharacterTile",
  component: CharacterTile,
  parameters: { layout: "centered" },
  args: {
    image: character.images[0],
    name: character.name.en,
    lang: "en",
    checked: false,
    onToggle: fn(),
    onOpen: fn(),
  },
  render: function Interactive(args) {
    const [checked, setChecked] = useState(args.checked);
    return (
      <CharacterTile
        {...args}
        checked={checked}
        onToggle={() => {
          setChecked(!checked);
          args.onToggle();
        }}
      />
    );
  },
});
export const Default = meta.story({});
export const Artwork = meta.story({ args: { image: character.images[4] } });
export const LowResolution = meta.story({
  args: {
    image: remoteCharacters[0].images[2],
    name: remoteCharacters[0].name.en,
  },
});
export const Selected = meta.story({ args: { checked: true } });
