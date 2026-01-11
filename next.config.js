/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Move from experimental to root level (Next.js 15+)
  serverExternalPackages: [],
  // Disable webpack stats and build traces
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.plugins = config.plugins || [];
    }
    return config;
  },
}

module.exports = nextConfig
