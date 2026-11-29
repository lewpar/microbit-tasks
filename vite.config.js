import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// One page (index.html) for the whole site: React Router shows the home page or a lab from the address
// after #, and each lab is split into its own chunk that loads when it's opened.
// base "./" keeps every link relative, so the built dist/ folder works from any LMS or web folder.
export default defineConfig({
  base: "./",
  plugins: [react()]
});
