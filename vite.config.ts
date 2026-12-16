import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import wasm from "vite-plugin-wasm";
export default defineConfig({
  plugins: [react(), wasm()],
  base: "./",
  resolve: {
    alias: {
      "./rapier-runtime.js": fileURLToPath(
        new URL("./src/vehicle/rapier-browser.ts", import.meta.url),
      ),
    },
  },
  optimizeDeps: { exclude: ["@dimforge/rapier3d"] },
  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/@dimforge/rapier3d/"))
            return "physics";
          if (id.includes("/node_modules/three/")) return "three";
        },
      },
    },
  },
});
