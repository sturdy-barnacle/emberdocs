/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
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
