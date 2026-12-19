/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    outputFileTracingIncludes: {
      "/admin": ["./data/courses-store.json"],
      "/api/courses": ["./data/courses-store.json"],
      "/api/courses/[id]": ["./data/courses-store.json"],
      "/api/course-images/[filename]": ["./data/course-uploads/**/*"],
    },
  },
};

export default nextConfig;
