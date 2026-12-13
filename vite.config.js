import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

function pwaBuildStampPlugin() {
  return {
    name: "pwa-build-stamp",
    closeBundle() {
      const outDir = path.resolve(process.cwd(), "dist");
      if (!fs.existsSync(outDir)) return;

      const swPath = path.join(outDir, "sw.js");
      if (fs.existsSync(swPath)) {
        const stamp = `v-${Date.now().toString(36)}`;
        const raw = fs.readFileSync(swPath, "utf8");
        fs.writeFileSync(swPath, raw.replaceAll("__SW_CACHE_VERSION__", stamp), "utf8");
      }

      fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
    }
  };
}

export default defineConfig({
  base: "./",
  plugins: [pwaBuildStampPlugin()],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    chunkSizeWarningLimit: 900
  }
});
