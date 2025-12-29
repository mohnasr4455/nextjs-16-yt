// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cacheComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "nautical-fish-410.convex.cloud",  // ← الدومين الصحيح من الخطأ
      },
    ],
  },
};

// export default nextConfig;
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   cacheComponents: true,
//   images: {
//     remotePatterns: [
//       {
//         hostname: "images.unsplash.com",
//         protocol: "https",
//         port: "",
//       },
//       {
//         hostname: "grateful-mosquito-699.convex.cloud",
//         protocol: "https",
//         port: "",
//       },
//     ],
//   },
// };

export default nextConfig;
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   cacheComponents: true,
//   images: {
//     remotePatterns: [
//       {
//         hostname: "images.unsplash.com",
//         protocol: "https",
//         port: "",
//       },
//       {
//         hostname: "grateful-mosquito-699.convex.cloud",
//         protocol: "https",
//         port: "",
//       },
//     ],
//   },
// };

// export default nextConfig;
