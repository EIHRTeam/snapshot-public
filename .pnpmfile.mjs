// Set opt-outs before dependency scripts and CLIs start, including in CI.
export const hooks = {
  updateConfig(config) {
    return {
      ...config,
      extraEnv: {
        ...config.extraEnv,
        IBM_TELEMETRY_DISABLED: "true",
        NEXT_TELEMETRY_DISABLED: "1",
        STORYBOOK_DISABLE_TELEMETRY: "1",
        OTEL_SDK_DISABLED: "true",
        DO_NOT_TRACK: "1",
      },
    };
  },
};
