import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Gallery } from "./Gallery";
import { endministrator as detail } from "./sample";

const meta = preview.meta({
  title: "Snapshot/Gallery Detail",
  component: Gallery,
  parameters: { layout: "fullscreen" },
  args: { detail },
});

export const Desktop = meta.story({});
export const SimplifiedChinese = meta.story({
  args: { initialLanguage: "zh" },
});
export const Weapon = meta.story({ args: { section: "weapons" } });
export const Threat = meta.story({ args: { section: "threats" } });
export const VariableSizes = meta.story({
  args: {
    detail: {
      ...detail,
      images: [
        ...detail.images,
        ...detail.images
          .slice()
          .reverse()
          .map(({ id, url, kind, filename }) => ({
            id: id + "-unknown",
            url,
            kind,
            filename,
          })),
      ],
    },
  },
});

export const PreviewAndSelect = meta.story({
  play: async ({ canvas, userEvent }) => {
    const back = canvas.getByRole("link", { name: "Back to gallery" });
    await expect(back.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(canvas.getByText("Back to gallery")).toHaveStyle({
      textDecorationLine: "underline",
    });
    await userEvent.click(
      canvas.getByRole("button", { name: /Open image.*Three-view sheet/ }),
    );
    await expect(
      await canvas.findByRole("button", { name: "Three-view sheet · 4" }),
    ).toHaveAttribute("aria-current", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(canvas.queryByRole("dialog")).toBeNull());
    const count = canvas.getByText("5 images");
    const before = count.getBoundingClientRect();
    await userEvent.click(canvas.getByRole("checkbox", { name: /Select all/ }));
    await expect(
      canvas.getByRole("button", { name: "5 selected" }),
    ).toBeVisible();
    await expect(count.getBoundingClientRect().left).toBe(before.left);
    await expect(count.getBoundingClientRect().top).toBe(before.top);
    await userEvent.click(
      canvas.getByRole("button", { name: /Select.*Front view/ }),
    );
    await userEvent.click(canvas.getByRole("button", { name: "4 selected" }));
    await expect(
      canvas.queryByRole("checkbox", { name: /Front view/ }),
    ).toBeNull();
    await userEvent.click(
      canvas.getByRole("button", { name: "Show all images" }),
    );
    await expect(
      canvas.getByRole("checkbox", { name: /Front view/ }),
    ).not.toBeChecked();
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    );
    await expect(
      canvas.getByRole("button", { name: /Open image.*Three-view sheet/ }),
    ).toBeVisible();
  },
});
