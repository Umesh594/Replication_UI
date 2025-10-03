// next.config.mjs
import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // swcMinify is automatic in Next.js 15+, no need to include
  webpack: (config) => {
    // set up path alias like in Vite
    config.resolve.alias["@"] = path.resolve("./src");
    return config;
  },
};

export default nextConfig;
