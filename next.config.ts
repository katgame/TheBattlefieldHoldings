import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Self-contained `node server.js` output for Windows Server / IIS + reverse proxy */
  output: "standalone",
};

export default nextConfig;
