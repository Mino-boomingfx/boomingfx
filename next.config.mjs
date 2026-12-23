/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Sitemap and robots are files for crawlers, not pages for search results.
        source: "/:file(sitemap.xml|robots.txt)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
