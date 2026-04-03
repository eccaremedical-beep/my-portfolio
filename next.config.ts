import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Prefer this project when a parent directory also has a lockfile
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
