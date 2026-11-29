import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// One page (index.html) for the whole site: React Router shows the home page or a lab from the address
// after #, and each lab is split into its own chunk that loads when it's opened.
// The build goes to docs/, which GitHub Pages can publish straight from the branch.
// base "./" keeps every link relative, so the site also works from any LMS or web folder.
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    // GitHub Pages runs Jekyll on the folder unless .nojekyll is there; Jekyll would hide files starting with _
    { name: "nojekyll", closeBundle() { fs.writeFileSync(path.resolve(__dirname, "docs", ".nojekyll"), ""); } }
  ],
  build: { outDir: "docs", emptyOutDir: true }
});
