import { defineMain } from "@storybook/nextjs-vite/node";
import { createBuildInfo } from "../src/lib/build-info";

const buildInfo = createBuildInfo();

export default defineMain({
  core: { disableTelemetry: true },
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  viteFinal: async (config) => ({
    ...config,
    define: {
      ...config.define,
      "process.env.NEXT_PUBLIC_BUILD_COMMIT": JSON.stringify(buildInfo.commit),
      "process.env.NEXT_PUBLIC_BUILD_TIME": JSON.stringify(buildInfo.buildTime),
    },
  }),
});
