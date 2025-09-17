

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: "localhost" },
      { hostname: "randomuser.me" },
      { hostname: "studio.servly.app" },
      { hostname: "px.ads.linkedin.com" },
      {
        protocol: 'https',
        hostname: "68b80a40299cc53ab137f4a1.s3.amazonaws.com",
        pathname: '/files/**',
      }
    ],
    // Allow images with query parameters (for S3 signed URLs)
    dangerouslyAllowSVG: true,
    unoptimized: process.env.NODE_ENV === 'production' ? false : false,
  },
  transpilePackages: ["geist"],
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
};
export default nextConfig;
