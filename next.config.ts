import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emits .next/standalone with a minimal server.js for the Docker runner stage.
  output: "standalone",
};

export default nextConfig;
