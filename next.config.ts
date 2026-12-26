import type { NextConfig } from "next";
import { createBuildInfo } from "./src/lib/build-info";

// Also opt out when Next.js loads this project outside pnpm.
process.env.NEXT_TELEMETRY_DISABLED = "1";

const buildInfo = createBuildInfo();

const nextConfig: NextConfig = {
  agentRules: false,
  env: {
    NEXT_PUBLIC_BUILD_COMMIT: buildInfo.commit,
    NEXT_PUBLIC_BUILD_TIME: buildInfo.buildTime,
  },
  output: "export",
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
    turbopackRustReactCompiler: true,
  },
};

export default nextConfig;
