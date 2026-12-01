/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL:
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === "production"
        ? "https://pos-backend-iota.vercel.app/api"
        : "http://localhost:3001/api"),
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
  },
};

module.exports = nextConfig;
