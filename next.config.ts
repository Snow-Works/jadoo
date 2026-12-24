import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Tell Turbopack our project root explicitly.
  // Fixes the warning about "package-lock.json in /Users/user
  // because it is outside the current Git repository".
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
