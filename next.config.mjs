/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    remotePatterns: [{ hostname: "localhost" }, { hostname: "randomuser.me" }],
    unoptimized: true
  },
  transpilePackages: ["geist"],
};

export default nextConfig;
