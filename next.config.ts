import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Smaller self-contained server output for VPS / PM2 deploys
  output: "standalone",
  async redirects() {
    const permanent = true;
    const toBusinessLaunch = [
      "/digital-marketing",
      "/digital-marketing-landing",
      "/digital-marketing-landing-page",
      "/digital-marketing-services",
      "/digitalmarketing",
      "/digital-marketing-qatar",
      "/landing/digital-marketing",
      "/lp/digital-marketing",
      "/services/digital-marketing",
      "/marketing",
      "/marketing-landing",
      "/online-marketing",
      "/digital-business",
      "/start-digital-business",
    ];
    const aliases: { source: string; destination: string }[] = [
      { source: "/about-us", destination: "/about" },
      { source: "/aboutus", destination: "/about" },
      { source: "/contact-us", destination: "/contact" },
      { source: "/contactus", destination: "/contact" },
      { source: "/consultation", destination: "/contact" },
      { source: "/free-consultation", destination: "/contact" },
      { source: "/free-consultancy", destination: "/contact" },
      { source: "/book", destination: "/contact" },
      { source: "/book-consultation", destination: "/contact" },
      { source: "/book-now", destination: "/contact" },
      { source: "/visa", destination: "/visa-types" },
      { source: "/visas", destination: "/visa-types" },
      { source: "/visa-type", destination: "/visa-types" },
      { source: "/privacy", destination: "/privacy-policy" },
      { source: "/terms", destination: "/terms-and-conditions" },
      { source: "/cookies", destination: "/cookie-policy" },
      { source: "/refund", destination: "/refund-policy" },
      { source: "/home", destination: "/" },
      { source: "/index.html", destination: "/" },
      { source: "/sitemap", destination: "/sitemap.xml" },
      { source: "/robots", destination: "/robots.txt" },
    ];

    return [
      {
        source: "/",
        has: [{ type: "host", value: "vvqatar.com" }],
        destination: "https://www.vvqatar.com",
        permanent,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: "vvqatar.com" }],
        destination: "https://www.vvqatar.com/:path+",
        permanent,
      },
      ...toBusinessLaunch.map((source) => ({
        source,
        destination: "/business-launch",
        permanent,
      })),
      ...aliases.map((item) => ({ ...item, permanent })),
    ];
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        protocol: "https",
        hostname: "ibb.co",
      },
    ],
  },
};

export default nextConfig;
