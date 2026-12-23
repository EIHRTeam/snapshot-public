import { useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { GalleryToolbar } from "./GalleryToolbar";
import { initialFilters } from "./catalog";
import { endministrator } from "./sample";

const meta = preview.meta({
  title: "Snapshot/GalleryToolbar",
  component: GalleryToolbar,
  args: {
    lang: "en",
    filters: initialFilters,
    kinds: endministrator.images.map((image) => image.kind),
    versions: ["1.0", "1.1"],
    onChange: fn(),
  },
  render: function Interactive(args) {
    const [filters, setFilters] = useState(args.filters);
    return <GalleryToolbar {...args} filters={filters} onChange={setFilters} />;
  },
});
export const Default = meta.story({});
export const Filtered = meta.story({
  args: { filters: { query: "Endministrator", kind: "sheet", version: "1.0" } },
});
