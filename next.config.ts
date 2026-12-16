import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects/bank-telemarketing-old", destination: "/projects/bank-telemarketing", permanent: true },
      { source: "/resume-old:version(\\d*).pdf", destination: "/resume.pdf", permanent: true },
    ];
  },
  async headers() {
    return ["/projects/halloween-demand-old", "/projects/warranty-optimization-old", "/demos/rag"].map(source => ({
      source, headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }));
  },
};

export default nextConfig;
