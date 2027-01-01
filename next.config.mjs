/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  experimental: {
    // With inlining on (the default), sidebar link prefetches return 404 on the docs
    // catch-all route in Next.js 16.4.6 and 16.5.3. Retest before removing.
    prefetchInlining: false,
  },
  async rewrites() {
    // Get EMBERDOCS_BASE_ROUTE from environment, default to /docs
    const baseRoute = process.env.EMBERDOCS_BASE_ROUTE || '/docs';
    
    // If it's already /docs, no rewrite needed (route already matches)
    if (baseRoute === '/docs') {
      return [];
    }
    
    // Otherwise, rewrite the custom base route to /docs route
    return [
      {
        source: `${baseRoute}/:path*`,
        destination: '/docs/:path*',
      },
    ];
  },
};

export default nextConfig;
