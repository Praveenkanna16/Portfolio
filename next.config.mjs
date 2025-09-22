/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimize for production deployment
  images: {
    domains: ['localhost'],
    unoptimized: false,
  },
  // Handle environment variables properly
  env: {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL,
    UMAMI_DOMAIN: process.env.UMAMI_DOMAIN,
    UMAMI_SITE_ID: process.env.UMAMI_SITE_ID,
  },
  // Ensure proper build optimization
  swcMinify: true,
  compress: true,
};

export default nextConfig;
