import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@restova/ui', '@restova/types'],
};

export default nextConfig;