// Static export for GitHub Pages. The base path is set by the deploy workflow
// (for a repository named "portfolio" it is "/portfolio"). Locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
