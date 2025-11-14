/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable transpiling packages from the monorepo
  transpilePackages: ['@gappy/ui', '@gappy/core'],
  // Optionally configure image domains for production
  images: {
    domains: [],
  },
};

module.exports = nextConfig;
