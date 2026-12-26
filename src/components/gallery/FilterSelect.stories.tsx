import { useState } from "react";
import { expect, fn, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { FilterSelect } from "./FilterSelect";

const meta = preview.meta({
  title: "Snapshot/FilterSelect",
  component: FilterSelect,
  args: {
    allLabel: "All versions",
    valuePrefix: "Version",
    options: [
      { value: "1.0", label: "1.0" },
      { value: "1.1", label: "1.1" },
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
export const Hover = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.hover(await page.findByRole("option", { name: "1.0" }));
    await expect(
      page.getByRole("option", { selected: true }),
    ).toHaveTextContent("All versions");
  },
});
export const Versions = meta.story({
  args: {
    value: "1.0",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    const page = within(canvasElement.ownerDocument.body);
    await expect(
      await page.findByRole("option", { selected: true }),
    ).toHaveTextContent("1.0");
  },
});
