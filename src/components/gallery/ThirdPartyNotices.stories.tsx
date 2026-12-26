import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { ThirdPartyNotices } from "./ThirdPartyNotices";
import { getNoticeGroups } from "./third-party-notices";

const meta = preview.meta({
  title: "Snapshot/ThirdPartyNotices",
  component: ThirdPartyNotices,
  parameters: { layout: "fullscreen" },
  args: { groups: getNoticeGroups() },
  argTypes: { groups: { control: false } },
});

export const MixedScopes = meta.story({});

export const Expanded = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("react"));
    await expect(
      canvas.getByRole("link", { name: /Source code · react / }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Read License · MIT" }),
    ).toHaveAttribute("href", "/copyright/mit");
  },
});

export const SimplifiedChinese = meta.story({
  args: { initialLanguage: "zh" },
});
