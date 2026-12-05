import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/:lang(fr|en)/plateforme",
        destination: "/:lang/technologie",
        permanent: true,
      },
    ];
  },
};

export default withPayload(nextConfig);
