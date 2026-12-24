import type { NextConfig } from "next";
import { writeContentCatalog } from "./data/content-catalog.build";

writeContentCatalog();

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/contact", destination: "/contacts", permanent: true },
      {
        source: "/blog/:date(\\d{4}-\\d{2}-\\d{2})-tech-digest",
        destination: "/daily/:date",
        permanent: true,
      },
    ];
  },
  compiler: {
    styledComponents: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
