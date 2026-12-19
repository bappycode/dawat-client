import type { NextConfig } from "next";
import { allowedImageHosts } from "./src/lib/image-hosts";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // next/image only loads photos from hosts listed here (the list lives in src/lib/image-hosts.ts)
    remotePatterns: allowedImageHosts.map((hostname) => ({ protocol: "https", hostname })),
  },
};

export default nextConfig;
