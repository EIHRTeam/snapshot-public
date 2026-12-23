import { useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { ImageViewer } from "./ImageViewer";
import { endministrator } from "./sample";

const meta = preview.meta({
  title: "Snapshot/ImageViewer",
  component: ImageViewer,
  parameters: { layout: "fullscreen" },
  args: {
    character: endministrator,
    lang: "en",
    onClose: fn(),
  },
  render: function Interactive(args) {
    const [opened, setOpened] = useState(true);

    return opened ? (
      <ImageViewer
        {...args}
        onClose={() => {
          args.onClose();
          setOpened(false);
        }}
      />
    ) : (
      <button className="snap-primary" onClick={() => setOpened(true)}>
        Open viewer
      </button>
    );
  },
});
export const Portrait = meta.story({});
export const Artwork = meta.story({
  args: { initialIndex: 4 },
});
