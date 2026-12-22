import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "cases/images/*.svg"],
      manifest: {
        name: "ECG Interpretation Competency Platform",
        short_name: "ECG Competency",
        description: "Open-source educational platform for measuring and improving ECG interpretation ability",
        theme_color: "#0c1726",
        background_color: "#f4efe6",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,json}"],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    globals: true,
  },
});
