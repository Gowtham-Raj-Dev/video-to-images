/** @type {import('next').NextConfig} */

const nextConfig = {
  output: "export",
  // INSIDE_BASE_PATH is set only by codelove-parent-domain/scripts/build-inside.mjs, for the copy at codelove.in/products/videotoimages/.
  basePath: process.env.INSIDE_BASE_PATH || undefined,
  // The upgrade reminder stops scripted builds; off for that copy only.
  ...(process.env.INSIDE_BASE_PATH ? { experimental: { agentUpgrade: false } } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
