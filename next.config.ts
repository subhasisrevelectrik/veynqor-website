import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The Kickstarter campaign is not running. Old links to /kickstarter,
      // including veynqor.com/ks and kickstarter.veynqor.com (Cloudflare rules
      // that land here), continue to the V-DRIVE page. Query strings such as
      // UTM tags pass through. Temporary on purpose, so the path can be reused.
      { source: "/kickstarter", destination: "/products/v-drive", permanent: false },
    ];
  },
};

export default nextConfig;
