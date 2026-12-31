import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These answers look into content/blog to know which posts exist.
  outputFileTracingIncludes: { "/api/talk/[slug]": ["./content/blog/**"] },
  // The pages of the old site are chapters of the home page now.
  redirects: async () => [
    { source: "/about", destination: "/#about", permanent: false },
    { source: "/work", destination: "/#initiatives", permanent: false },
    { source: "/blog/blog", destination: "/blog", permanent: true },
    { source: "/gallery", destination: "/", permanent: false },
    { source: "/api/rss", destination: "/rss.xml", permanent: true },
  ],
};

export default nextConfig;
