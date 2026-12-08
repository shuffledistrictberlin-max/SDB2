import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Für den Server beim Hoster: startet ohne eigene Dateien des Projekts.
  output: "standalone",
  images: {
    formats: ["image/webp"],
    // Vorschaubilder der YouTube-Solo-Videos
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  // Nur Dev/Vorschau: Der Vorschau-Proxy setzt einen anderen x-forwarded-host,
  // sonst lehnt Next.js Formular-Aktionen ab.
  ...(process.env.NODE_ENV !== "production"
    ? {
        experimental: {
          serverActions: {
            allowedOrigins: [
              "pv-9bb265c8fa1b-agent37-de0e6bdc-3208-41df-a158-bb2da0a3a327.freebuff.site",
              "pv-9bb265c8fa1b-agent37-ad8a7818-26c0-4d3e-b8df-10ebee7112da.freebuff.site",
              "pv-9bb265c8fa1b-agent37-6b84984e-fe58-4647-8b14-8566d0103cde.freebuff.site",
              "hnhfcwlfr3-3000.agent37.app",
            ],
          },
        },
      }
    : {}),
};

export default nextConfig;
