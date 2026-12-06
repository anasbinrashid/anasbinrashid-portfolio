/** @type {import('next').NextConfig} */

// GitHub Pages project sites are served from https://<user>.github.io/<repo>/
const basePath = "/anasbinrashid-portfolio";

const nextConfig = {
  basePath,
  // Static HTML export for GitHub Pages (writes to ./out).
  output: "export",
  // Exposed to the client so plain <a>/<img> paths to /public files get the prefix.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
