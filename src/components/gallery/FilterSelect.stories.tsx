import { useState } from "react";
import { expect, fn, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { FilterSelect } from "./FilterSelect";

const meta = preview.meta({
  title: "Snapshot/FilterSelect",
  component: FilterSelect,
  args: {
    allLabel: "All types",
    options: [
      { value: "single", label: "Single view" },
      { value: "three", label: "Three views" },
      { value: "model", label: "Model sheet" },
    ],
    value: "",
    onChange: fn(),
  },
  render: function Interactive(args) {
    const [value, setValue] = useState(args.value);
    return (
      <FilterSelect
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    );
  },
});

export const Default = meta.story({});
export const Types = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.hover(
      await page.findByRole("option", { name: "Single view" }),
    );
    await expect(
      page.getByRole("option", { selected: true }),
    ).toHaveTextContent("All types");
  },
});
export const Versions = meta.story({
  args: {
    allLabel: "All versions",
    options: [{ value: "original", label: "Original" }],
    value: "original",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    const page = within(canvasElement.ownerDocument.body);
    await expect(
      await page.findByRole("option", { selected: true }),
    ).toHaveTextContent("Original");
  },
});
