import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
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
