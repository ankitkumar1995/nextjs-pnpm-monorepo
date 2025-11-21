// next.config.ts (or next.config.mjs)
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * Enable the React Compiler (formerly React Server Compiler).
   * Recommended for performance and RSC features.
   * Only use if your codebase supports it.
   */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.example.com',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  /**
   * Allowed origins only works in dev. Useful when using tunneling tools
   * like ngrok or local.dev for testing webhook endpoints.
   */
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev'],

  /**
   * Redirects: Use when you permanently or temporarily move a route.
   * permanent: true  -> 308 redirect (SEO friendly)
   * permanent: false -> 307 redirect
   */
  async redirects() {
    return [
      {
        source: '/new-about', // old route
        destination: '/about', // new route
        permanent: true, // search engines update indexes
      },
    ];
  },

  /**
   * Rewrites: Same content, masked URL.
   * Useful for proxies, multi-tenancy, marketing URLs, backend API routing.
   */
  async rewrites() {
    return [
      {
        source: '/home', // what user sees in the browser
        destination: '/', // actual rendered content
      },
    ];
  },

  /**
   * Headers: Add custom response headers (security, caching, CORP/CORS, CSP, etc.)
   */
  async headers() {
    return [
      {
        source: '/about',
        headers: [
          { key: 'Cache-Control', value: 'max-age=3600' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default nextConfig;
