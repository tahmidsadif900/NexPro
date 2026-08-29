const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'illustrations.popsy.co', 'placehold.co'],
  },
  experimental: {
    // sql.js is a WASM/FS package — keep it out of webpack so it can read
    // its .wasm file and the on-disk SQLite file at runtime.
    serverComponentsExternalPackages: ['sql.js'],
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname);
    return config;
  },
};

module.exports = nextConfig;
