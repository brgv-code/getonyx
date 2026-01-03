/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@saas-template/ui",
    "@saas-template/database",
    "@saas-template/ai",
    "@saas-template/storage",
    "@saas-template/email",
  ],
};

module.exports = nextConfig;

