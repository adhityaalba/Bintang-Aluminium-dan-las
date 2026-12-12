import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Indonesian is the default locale; the root URL always lands on /id.
    return [{ source: "/", destination: "/id", permanent: false }];
  },
};

export default nextConfig;
