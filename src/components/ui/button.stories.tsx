import preview from "../../../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
    },
    size: {
      control: "select",
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
    },
  },
});

export const Default = meta.story({
  args: {
    children: "Button",
  },
});

export const Outline = meta.story({
  args: {
    variant: "outline",
    children: "Button",
  },
});

export const Secondary = meta.story({
  args: {
    variant: "secondary",
    children: "Button",
  },
});

export const Destructive = meta.story({
  args: {
    variant: "destructive",
    children: "Button",
  },
});

export const Ghost = meta.story({
  args: {
    variant: "ghost",
    children: "Button",
  },
});

export const Link = meta.story({
  args: {
    variant: "link",
    children: "Button",
  },
});

export const Large = meta.story({
  args: {
    size: "lg",
    children: "Button",
  },
});

export const Small = meta.story({
  args: {
    size: "sm",
    children: "Button",
  },
});
