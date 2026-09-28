/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@getonyx/ui",
    "@getonyx/database",
    "@getonyx/ai",
    "@getonyx/storage",
    "@getonyx/email",
  ],
};

module.exports = nextConfig;

