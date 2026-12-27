import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.oposicionesclaras.com" }],
        destination: "https://oposicionesclaras.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
