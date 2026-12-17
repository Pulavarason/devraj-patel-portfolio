import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 82] },
  poweredByHeader: false,
};
export default config;
