import type { NextConfig } from "next";

const getBasePath = () => {
  if (process.env.NEXT_PUBLIC_BASE_PATH !== undefined) {
    return process.env.NEXT_PUBLIC_BASE_PATH;
  }
  if (process.env.RENDER || process.env.VERCEL || process.env.NETLIFY) {
    return "";
  }
  if (process.env.GITHUB_ACTIONS) {
    return "/Sifratech-Website";
  }
  return "";
};

const basePath = getBasePath();

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
  },
};

export default nextConfig;
