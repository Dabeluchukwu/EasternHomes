/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  
  // Remote images (Cloudflare R2)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.R2_PUBLIC_HOSTNAME || "*.r2.dev",
        pathname: "/**",
      },
    ],
  },

  // Security headers with CSP
  async headers() {
    const isDev = process.env.NODE_ENV === "development";

    const csp = `
      default-src 'self';
      script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ""};
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: blob: https://*.r2.dev https://*.cloudflarestorage.com;
      font-src 'self' data:;
      connect-src 'self' ${isDev ? "webpack://*" : ""} ${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"};
      frame-ancestors 'none';
      base-uri 'self';
      form-action 'self';
    `
      .replace(/\s{2,}/g, " ")
      .trim();

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "*.r2.dev",
      pathname: "/**",
    },
    {
      protocol: "https",
      hostname: "images.unsplash.com",
      pathname: "/**",
    },
  ],
},
};

export default nextConfig;
