/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  // Updated configuration for Next.js 15
  serverExternalPackages: ['pg'],
  images: {
    domains: ['randomuser.me'],
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Don't polyfill or include node-specific modules in browser bundles
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        dns: false,
        child_process: false,
      };
    }
    
    return config;
  },
}

module.exports = nextConfig 