import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import portfolio from "./portfolio.plugin.js";

// base "./" lets the built site open from any folder or sub-path (GitHub Pages, a shared host).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), portfolio()],
});
