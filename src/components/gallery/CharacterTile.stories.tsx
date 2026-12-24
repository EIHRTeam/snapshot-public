import { type ComponentProps, useState } from "react";
import { expect, fn, spyOn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { CharacterTile } from "./CharacterTile";
import { endministrator as character } from "./sample";
import { characters as remoteCharacters } from "./remote-sample";

const legacyChrome =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.125 Safari/537.36";
const unsupportedImage = {
  ...character.images[0],
  url: "https://example.invalid/original.png",
  thumbnail: {
    url: "https://example.invalid/thumbnail.avif",
    animated: false,
  },
};
const loadErrorImage = {
  ...character.images[0],
  thumbnail: {
    url: "data:image/avif;base64,AAAA",
    animated: false,
  },
};

function useLegacyChrome() {
  const userAgent = spyOn(navigator, "userAgent", "get").mockReturnValue(
    legacyChrome,
  );
  return () => userAgent.mockRestore();
}

function InteractiveTile(args: ComponentProps<typeof CharacterTile>) {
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
}

const meta = preview.meta({
  title: "Snapshot/CharacterTile",
  component: CharacterTile,
  parameters: { layout: "centered" },
  args: {
    image: character.images[0],
    name: character.name.en,
    lang: "en",
    checked: false,
    selecting: false,
    priority: false,
    thumbnailState: "auto",
    onToggle: fn(),
    onOpen: fn(),
  },
  argTypes: {
    image: { control: "object" },
    name: { control: "text" },
    lang: { control: "inline-radio", options: ["en", "zh"] },
    checked: { control: "boolean" },
    selecting: { control: "boolean" },
    priority: { control: "boolean" },
    thumbnailState: {
      control: "select",
      options: ["auto", "checking", "ready", "unsupported", "error"],
    },
    onOpen: { control: false },
    onToggle: { control: false },
  },
  render: (args) => (
    <InteractiveTile
      key={[args.lang, args.checked, args.selecting, args.thumbnailState].join(
        ":",
      )}
      {...args}
    />
  ),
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
export const UnsupportedBrowser = meta.story({
  args: { image: unsupportedImage },
  beforeEach: useLegacyChrome,
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.getByText("Your browser is too old to display thumbnails"),
      ).toBeVisible(),
    );
    await expect(
      canvas
        .getByText("Your browser is too old to display thumbnails")
        .closest("button")
        ?.querySelector("img"),
    ).toBeNull();
  },
});
export const UnsupportedBrowserChinese = meta.story({
  args: { image: unsupportedImage, lang: "zh" },
  beforeEach: useLegacyChrome,
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.getByText("您的浏览器版本过低，尚不支持显示缩略图"),
      ).toBeVisible(),
    );
    await expect(
      canvas
        .getByText("您的浏览器版本过低，尚不支持显示缩略图")
        .closest("button")
        ?.querySelector("img"),
    ).toBeNull();
  },
});
export const LoadError = meta.story({
  args: { image: loadErrorImage },
  play: async ({ canvas }) => {
    const icon = await canvas.findByLabelText("Image unavailable");
    await expect(icon).toBeVisible();
    await expect(icon.closest("button")?.querySelector("img")).toBeNull();
  },
});
export const LoadErrorChinese = meta.story({
  args: { image: loadErrorImage, lang: "zh" },
  play: async ({ canvas }) => {
    const icon = await canvas.findByLabelText("图片加载失败");
    await expect(icon).toBeVisible();
    await expect(icon.closest("button")?.querySelector("img")).toBeNull();
  },
});
