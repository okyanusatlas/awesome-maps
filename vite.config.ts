import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set base for GitHub Pages: deploys at https://<user>.github.io/awesome-maps/
// Override with VITE_BASE for forks or custom domains.
const base = process.env.VITE_BASE ?? "/awesome-maps/";

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    sourcemap: true,
  },
});
