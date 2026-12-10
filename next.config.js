/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emit a self-contained server bundle for the production Docker image.
  // Does not affect `next dev` or `next start`.
  output: 'standalone',
  // Don't advertise the framework in responses.
  poweredByHeader: false,
  // Addresses that used to be pages. Each goes to the page that replaced it,
  // so old links, bookmarks and search results still land somewhere real.
  async redirects() {
    const moved = (source, destination) => ({ source, destination, permanent: true });
    return [
      moved('/agent', '/mcp'),
      moved('/request-demo', '/contact'),
      moved('/platform/test-management', '/platform#test-management'),
      moved('/platform/test-automation', '/platform#test-automation'),
      moved('/platform/ai-test-assistant', '/platform#ai-test-assistant'),
      moved('/platform/defect-management', '/platform#defect-management'),
      moved('/platform/release-orchestration', '/platform#release-orchestration'),
      moved('/platform/insights-reports', '/platform#insights-and-reports'),
      moved('/solutions', '/#roles'),
      moved('/solutions/:page*', '/#roles'),
      moved('/resources', '/newsletters'),
      moved('/status', '/contact'),
      moved('/careers', 'https://www.hire3x.com/careers'),
    ];
  },
  images: {
    // Serve modern formats first; Next falls back to the source format.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

module.exports = nextConfig;
