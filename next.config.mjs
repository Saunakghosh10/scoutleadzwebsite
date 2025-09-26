/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  outputFileTracingExcludes: {
    '*': [
      'node_modules/**',
    ],
  },
};

export default nextConfig;