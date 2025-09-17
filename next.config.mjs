

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: "localhost" },
      { hostname: "randomuser.me" },
      { hostname: "studio.servly.app" },
      { hostname: "px.ads.linkedin.com" },
      { hostname: "68b80a40299cc53ab137f4a1.s3.amazonaws.com" }
    ],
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
